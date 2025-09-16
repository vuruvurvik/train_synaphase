# train_scheduler_multiresource.py
"""
Multi-resource hybrid train scheduler
- Greedy baseline + CP-SAT refinement (OR-Tools)
- Each train has a route: list of segments {res: resource_id, p: processing_time, travel: transit_to_next}
- Prevents overlapping occupancy on same resource across trains
- Minimizes weighted sum of delays measured at the first resource (start delay)
Units: minutes (integers)
"""

from ortools.sat.python import cp_model
from itertools import combinations
import random
import json


# -------------------------
# Helper & data structures
# -------------------------
def make_demo_trains():
    """
    Example creation of trains with multi-resource routes.
    Each train: dict {
        id: str,
        r: earliest arrival to first resource (int),
        sched: scheduled start at first resource (int),
        w: priority weight (int),
        route: [ {res: 'S1', p: 5, travel: 2}, {res: 'S2', p:4, travel:0}, ... ]
    }
    travel is time to reach next resource after exiting current (>=0).
    """
    # Two junctions / resources: S1, S2, S3 etc.
    trains = [
        {"id": "T1", "r": 0,  "sched": 0,  "w": 10,
         "route": [{"res": "R1", "p": 6, "travel": 3}, {"res": "R2", "p": 4, "travel": 0}]},
        {"id": "T2", "r": 2,  "sched": 2,  "w": 5,
         "route": [{"res": "R1", "p": 5, "travel": 2}, {"res": "R3", "p": 7, "travel": 0}]},
        {"id": "T3", "r": 4,  "sched": 4,  "w": 1,
         "route": [{"res": "R2", "p": 6, "travel": 2}]},
        {"id": "T4", "r": 3,  "sched": 3,  "w": 8,
         "route": [{"res": "R1", "p": 4, "travel": 1}, {"res": "R2", "p": 5, "travel": 0}]},
    ]
    return trains


def flatten_usages(trains):
    """
    Return list of usages. Each usage corresponds to one train visiting one resource.
    Each usage: {
      'uid': (train_id, idx),
      'train': train_id,
      'idx': index in route,
      'res': resource id,
      'p': processing time,
      'earliest': earliest possible start (r for idx==0, else 0 placeholder; tightened later),
      'sched': scheduled start of train (for delay calc)
    }
    """
    usages = []
    for tr in trains:
        for idx, seg in enumerate(tr['route']):
            usages.append({
                'uid': (tr['id'], idx),
                'train': tr['id'],
                'idx': idx,
                'res': seg['res'],
                'p': int(seg['p']),
                'travel': int(seg.get('travel', 0)),
                'earliest': int(tr['r']) if idx == 0 else 0,
                'sched': int(tr['sched']),
                'weight': int(tr['w'])
            })
    return usages


# -------------------------
# Greedy scheduling baseline
# -------------------------
def greedy_multi_schedule(trains, horizon):
    """
    Greedy resource-aware scheduler:
    - Processes trains in order of (-weight, r, sched)
    - For each train, for each route segment, schedule at earliest feasible time considering resource occupancy and travel times
    - Returns start_times map: { (train_id, idx): start_min }
    """
    # resource availability times (resource -> next free time)
    res_free = {}
    start_times = {}

    # Sort trains by priority then earliest arrival
    order = sorted(trains, key=lambda t: (-t['w'], t['r'], t['sched']))

    for tr in order:
        cur_time = tr['r']  # earliest arrival to first resource
        for idx, seg in enumerate(tr['route']):
            res = seg['res']
            p = int(seg['p'])
            # resource free time
            free = res_free.get(res, 0)
            start = max(cur_time, free)
            # clamp to horizon
            if start > horizon:
                start = horizon
            start_times[(tr['id'], idx)] = int(start)
            # update resource free time
            res_free[res] = int(start) + p
            # compute time when train can reach next resource
            cur_time = int(start) + p + int(seg.get('travel', 0))
    return start_times


# -------------------------
# Possible overlap heuristic
# -------------------------
def possible_overlap_usage(u1_earliest, u1_p, u2_earliest, u2_p, horizon):
    """
    Rough check whether usage windows could overlap within horizon.
    Use earliest and latest windows: earliest_i .. horizon - p_i
    """
    latest1 = horizon - u1_p
    latest2 = horizon - u2_p
    if u1_earliest > latest1 or u2_earliest > latest2:
        return False
    # simple interval possibility test
    if u1_earliest <= latest2 + u2_p and u2_earliest <= latest1 + u1_p:
        return True
    return False


# -------------------------
# CP-SAT multi-resource scheduler
# -------------------------
def schedule_multi_resource_cp_sat(trains, horizon=240, time_limit_seconds=8):
    """
    Main optimizer for multi-resource scheduling.
    Returns:
      {
        'status': str,
        'objective': float,
        'schedule': [ {train, idx, res, start, exit} ... ],
        'delays': {train: delay_at_first_segment},
      }
    """
    # Build usages per train-route
    usages = flatten_usages(trains)
    # Map usages for convenience
    usage_by_key = {u['uid']: u for u in usages}
    # Group usages by resource
    resources = {}
    for u in usages:
        resources.setdefault(u['res'], []).append(u)

    # Greedy baseline to get feasible times and tighten some orderings
    greedy = greedy_multi_schedule(trains, horizon)

    # Build CP-SAT model
    model = cp_model.CpModel()

    # start vars per usage
    start = {}
    exitv = {}
    delay = {}  # per train measured at first segment
    # track train first-usage keys
    train_first = {}
    for tr in trains:
        train_first[tr['id']] = (tr['id'], 0)

    for u in usages:
        key = u['uid']  # (train, idx)
        start[key] = model.NewIntVar(0, horizon, f"start_{u['train']}_{u['idx']}")
        exitv[key] = model.NewIntVar(0, horizon + 200, f"exit_{u['train']}_{u['idx']}")

    # one delay var per train (at first resource)
    for tr in trains:
        delay[tr['id']] = model.NewIntVar(0, horizon, f"delay_{tr['id']}")

    # internal mapping for quick access to train route segments
    train_routes = {tr['id']: tr['route'] for tr in trains}

    # Add per-usage constraints: exit = start + p, earliest for first segment
    for u in usages:
        key = u['uid']
        model.Add(exitv[key] == start[key] + u['p'])
        if u['idx'] == 0:
            # earliest arrival constraint
            model.Add(start[key] >= u['earliest'])

    # enforce sequence within each train: next start >= prev exit + travel
    for tr in trains:
        tid = tr['id']
        for idx in range(len(tr['route']) - 1):
            k1 = (tid, idx)
            k2 = (tid, idx + 1)
            travel = int(tr['route'][idx].get('travel', 0))
            model.Add(start[k2] >= exitv[k1] + travel)

    # create boolean precedence variables for potentially conflicting usages on same resource
    precedence = {}  # (key1, key2) -> Bool where key1 before key2
    for res, use_list in resources.items():
        # for each unordered pair of usages on same resource
        for u1, u2 in combinations(use_list, 2):
            k1 = u1['uid']
            k2 = u2['uid']
            # compute earliest starts approximations
            e1 = u1['earliest'] if u1['idx'] == 0 else 0
            e2 = u2['earliest'] if u2['idx'] == 0 else 0
            if possible_overlap_usage(e1, u1['p'], e2, u2['p'], horizon):
                var = model.NewBoolVar(f"prec_{k1[0]}_{k1[1]}__{k2[0]}_{k2[1]}")
                precedence[(k1, k2)] = var
                # if var true -> k1 before k2
                model.Add(start[k2] >= exitv[k1]).OnlyEnforceIf(var)
                # else -> k2 before k1
                model.Add(start[k1] >= exitv[k2]).OnlyEnforceIf(var.Not())
            else:
                # if cannot overlap, can try to fix order to greedy if exists
                # if greedy says k1 before k2 then enforce, else enforce reverse
                if k1 in greedy and k2 in greedy:
                    if greedy[k1] + u1['p'] <= greedy[k2]:
                        model.Add(start[k2] >= exitv[k1])
                    elif greedy[k2] + u2['p'] <= greedy[k1]:
                        model.Add(start[k1] >= exitv[k2])
                    else:
                        # no decision: create var fallback
                        var = model.NewBoolVar(f"prec_fallback_{k1}_{k2}")
                        precedence[(k1, k2)] = var
                        model.Add(start[k2] >= exitv[k1]).OnlyEnforceIf(var)
                        model.Add(start[k1] >= exitv[k2]).OnlyEnforceIf(var.Not())
                else:
                    # fallback: create var
                    var = model.NewBoolVar(f"prec_fallback_{k1}_{k2}")
                    precedence[(k1, k2)] = var
                    model.Add(start[k2] >= exitv[k1]).OnlyEnforceIf(var)
                    model.Add(start[k1] >= exitv[k2]).OnlyEnforceIf(var.Not())

    # Delay variables: measured as start_of_first_segment - sched (clamped >=0)
    for tr in trains:
        first_key = (tr['id'], 0)
        model.Add(delay[tr['id']] >= start[first_key] - tr['sched'])
        model.Add(delay[tr['id']] >= 0)

    # Objective: minimize weighted sum of delays (weights per train)
    obj_terms = []
    for tr in trains:
        obj_terms.append(int(tr['w']) * delay[tr['id']])
    model.Minimize(sum(obj_terms))

    # Optionally, add small tie-breaker to keep schedule near greedy starts (soft) by minimizing sum of absolute deviation
    # (skipped for simplicity; can add if desired)

    # Solver
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit_seconds
    solver.parameters.num_search_workers = 8
    solver.parameters.random_seed = 1

    result = solver.Solve(model)
    status = solver.StatusName(result)

    # Build solution
    sol = {"status": status, "objective": None, "schedule": [], "delays": {}}
    if result in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        # extract per-usage schedule
        for u in usages:
            key = u['uid']
            st = int(solver.Value(start[key]))
            ex = int(solver.Value(exitv[key]))
            sol["schedule"].append({
                "train": key[0],
                "idx": key[1],
                "res": u['res'],
                "start": st,
                "exit": ex,
                "p": u['p']
            })
        for tr in trains:
            sol["delays"][tr['id']] = int(max(0, solver.Value(delay[tr['id']])))
        sol["objective"] = solver.ObjectiveValue()
    else:
        # fallback: use greedy single-resource scheduling as feasible plan
        greedy_starts = greedy_multi_schedule(trains, horizon)
        for u in usages:
            key = u['uid']
            st = greedy_starts.get(key, 0)
            ex = st + u['p']
            sol["schedule"].append({
                "train": key[0],
                "idx": key[1],
                "res": u['res'],
                "start": st,
                "exit": ex,
                "p": u['p']
            })
        for tr in trains:
            first = (tr['id'], 0)
            s = greedy_starts.get(first, tr['r'])
            sol["delays"][tr['id']] = max(0, s - tr['sched'])
        sol["objective"] = sum(int(tr['w']) * sol["delays"][tr['id']] for tr in trains)
        sol["status"] = "FALLBACK_GREEDY"

    return sol


# -------------------------
# Demo / run
# -------------------------
def demo():
    random.seed(1)
    # example trains with multiple resources
    trains = [
        {"id": "T1", "r": 0, "sched": 0, "w": 10,
         "route": [{"res": "J1", "p": 6, "travel": 2}, {"res": "J2", "p": 5, "travel": 0}]},
        {"id": "T2", "r": 1, "sched": 1, "w": 5,
         "route": [{"res": "J1", "p": 5, "travel": 3}, {"res": "J3", "p": 7, "travel": 0}]},
        {"id": "T3", "r": 4, "sched": 4, "w": 1,
         "route": [{"res": "J2", "p": 6, "travel": 2}]},
        {"id": "T4", "r": 2, "sched": 2, "w": 8,
         "route": [{"res": "J1", "p": 4, "travel": 1}, {"res": "J2", "p": 5, "travel": 0}]},
        {"id": "T5", "r": 5, "sched": 5, "w": 5,
         "route": [{"res": "J3", "p": 6, "travel": 0}]},
    ]

    print("Input trains and routes:")
    for tr in trains:
        print(f"{tr['id']} (r={tr['r']}, sched={tr['sched']}, w={tr['w']}):")
        for idx, seg in enumerate(tr['route']):
            print(f"  seg {idx}: res={seg['res']}, p={seg['p']}, travel={seg.get('travel',0)}")
    print("\nRunning multi-resource scheduler (CP-SAT refine)...")
    sol = schedule_multi_resource_cp_sat(trains, horizon=200, time_limit_seconds=8)

    print("\nStatus:", sol['status'])
    print("Objective (weighted delay):", sol['objective'])
    print("\nResulting usages (sorted by start):")
    rows = sorted(sol['schedule'], key=lambda x: (x['start'], x['train'], x['idx']))
    for r in rows:
        print(f"{r['train']} seg{r['idx']} @ {r['res']}: start={r['start']}, exit={r['exit']}, p={r['p']}")
    print("\nPer-train delays at first segment:")
    for tr_id, d in sol['delays'].items():
        print(f"{tr_id}: delay={d}")

    print("\nJSON output:")
    print(json.dumps(sol, indent=2))


if __name__ == "__main__":
    demo()
