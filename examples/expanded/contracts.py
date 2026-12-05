#!/usr/bin/env python3
"""Verify the shared course fixtures with independent Python implementations."""

import json
import sys
from pathlib import Path
from typing import Any, Dict, Tuple


def is_strict_int(v: Any) -> bool:
    return isinstance(v, int) and not isinstance(v, bool)


def eval_booking_capacity(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    s = inp.get("freeSeats")
    if not is_strict_int(s) or s < 0:
        return None, "INVALID_FREE_SEATS"
    return s > 0, None


def eval_quiz_threshold(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    score = inp.get("score")
    if not is_strict_int(score) or score < 0 or score > 100:
        return None, "INVALID_SCORE"
    return score >= 60, None


def eval_library_checkout(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    is_available = inp.get("isAvailable")
    borrowed = inp.get("borrowedCount")
    if not isinstance(is_available, bool) or not is_strict_int(borrowed) or borrowed < 0:
        return None, "INVALID_CHECKOUT_INPUT"
    return is_available and borrowed < 3, None


def eval_booking_with_permission(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    free_seats = inp.get("freeSeats")
    has_permission = inp.get("hasPermission")
    if not is_strict_int(free_seats) or free_seats < 0 or not isinstance(has_permission, bool):
        return None, "INVALID_BOOKING_INPUT"
    return free_seats > 0 and has_permission, None


def eval_quiz_scorer(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    key = inp.get("key")
    ans = inp.get("answers")
    if not isinstance(key, list) or not isinstance(ans, list) or len(key) != len(ans):
        return None, "INVALID_LENGTH"
    score = sum(1 for k, a in zip(key, ans) if k == a)
    return score, None


def eval_threshold_comparison(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    h = inp.get("trainingHours")
    if not is_strict_int(h) or h < 0:
        return None, "INVALID_HOURS"
    return h >= 4, None


def eval_grade_tier_order(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    s = inp.get("score")
    if not is_strict_int(s) or s < 0 or s > 100:
        return None, "INVALID_SCORE"
    if s >= 85:
        return "Distinction", None
    if s >= 60:
        return "Pass", None
    return "Try again", None


def eval_list_filter_count(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    scores = inp.get("scores")
    if not isinstance(scores, list):
        return None, "INVALID_SCORES_LIST"
    count = 0
    for s in scores:
        if not is_strict_int(s) or s < 0 or s > 100:
            return None, "INVALID_SCORES_LIST"
        if s >= 60:
            count += 1
    return count, None


def eval_map_lookup_default(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    room_map = inp.get("roomMap")
    room_id = inp.get("roomId")
    if not isinstance(room_map, dict) or not isinstance(room_id, str) or room_id.strip() == "":
        return None, "INVALID_ROOM_ID"
    if room_id not in room_map:
        return "UNKNOWN_ROOM", None
    return room_map[room_id], None


def eval_list_count_cross_lang(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    counts = inp.get("seatCounts")
    if not isinstance(counts, list):
        return None, "INVALID_SEAT_LIST"
    open_count = 0
    for c in counts:
        if not is_strict_int(c) or c < 0:
            return None, "INVALID_SEAT_LIST"
        if c > 0:
            open_count += 1
    return open_count, None


def check_group_booking(free_seats, requested, has_permission):
    if (
        not is_strict_int(free_seats)
        or not is_strict_int(requested)
        or free_seats < 0
        or requested < 1
        or not isinstance(has_permission, bool)
    ):
        return None, "INVALID_GROUP_BOOKING"
    return has_permission and requested <= free_seats, None


def eval_multi_lang_booking_port(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    return check_group_booking(inp.get("freeSeats"), inp.get("requested"), inp.get("hasPermission"))


def eval_capacity_bounds(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    n = inp.get("groupSize")
    if not is_strict_int(n) or n < 0:
        return None, "INVALID_GROUP_SIZE"
    return 1 <= n <= 12, None


def eval_empty_single_list(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    seat_list = inp.get("seatList")
    if not isinstance(seat_list, list):
        return None, "INVALID_SEAT_LIST"
    for n in seat_list:
        if not is_strict_int(n) or n < 0:
            return None, "INVALID_SEAT_LIST"
    if len(seat_list) == 0:
        return "NO_ROOMS", None
    return max(seat_list), None


def eval_extended_group_booking(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    return check_group_booking(inp.get("freeSeats"), inp.get("requestedSeats"), inp.get("hasPermission"))


def eval_lab_equipment_loan(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    stock_map = inp.get("stockMap")
    item_code = inp.get("itemCode")
    clearance = inp.get("hasSafetyClearance")
    if (
        not isinstance(stock_map, dict)
        or not isinstance(item_code, str)
        or item_code.strip() == ""
        or not isinstance(clearance, bool)
    ):
        return None, "INVALID_LOAN_INPUT"
    raw = stock_map.get(item_code, 0)
    if not is_strict_int(raw) or raw < 0:
        return None, "INVALID_LOAN_INPUT"
    return clearance and raw > 0, None


def eval_waitlist_promoter(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    waitlist = inp.get("waitlist")
    open_seats = inp.get("openSeats")
    if not isinstance(waitlist, list) or not is_strict_int(open_seats) or open_seats < 0:
        return None, "INVALID_WAITLIST_INPUT"
    eligible = []
    for entry in waitlist:
        if not isinstance(entry, dict) or not isinstance(entry.get("name"), str) or not isinstance(entry.get("eligible"), bool):
            return None, "INVALID_WAITLIST_INPUT"
        if entry["eligible"]:
            eligible.append(entry["name"])
    return eligible[:open_seats], None


def eval_attendance_eligibility(inp: Dict[str, Any]) -> Tuple[Any, str | None]:
    attended = inp.get("attended")
    total = inp.get("totalSessions")
    if (
        not is_strict_int(attended)
        or not is_strict_int(total)
        or total <= 0
        or attended < 0
        or attended > total
    ):
        return None, "INVALID_ATTENDANCE"
    if attended * 100 >= 80 * total:
        return "ELIGIBLE", None
    if attended * 100 >= 60 * total:
        return "WARNING", None
    return "INELIGIBLE", None


def eval_sequence_guard(inp):
    badge, stock = inp.get("safetyBadge"), inp.get("availableStock")
    if not isinstance(badge, bool) or not is_strict_int(stock) or stock < 0:
        return None, "INVALID_INPUT"
    approved = badge and stock > 0
    remaining = stock - int(approved)
    result = {"approved": approved, "remainingStock": remaining, "slipPrinted": approved}
    if inp.get("nextRequest"):
        result["secondApproved"] = badge and remaining > 0
    return result, None


def eval_threshold_and_not(inp):
    score, is_full = inp.get("score"), inp.get("isFull")
    if not is_strict_int(score) or not 0 <= score <= 100 or not isinstance(is_full, bool):
        return None, "INVALID_INPUT"
    return {"passed": score >= 70, "honors": score > 90, "canEnter": not is_full}, None


def eval_quiz_badge_tiers(inp):
    score = inp.get("score")
    if not is_strict_int(score) or not 0 <= score <= 100:
        return None, "INVALID_SCORE"
    for minimum, label in [(90, "Gold"), (75, "Silver"), (60, "Bronze"), (0, "Retake")]:
        if score >= minimum:
            return label, None


def eval_lab_loan_eligibility(inp):
    card, overdue = inp.get("hasStudentId"), inp.get("overdueCount")
    if not isinstance(card, bool) or not is_strict_int(overdue) or overdue < 0:
        return None, "INVALID_LOAN_INPUT"
    if not card:
        return "Declined: Missing student ID", None
    if overdue > 0:
        return "Declined: Return overdue items first", None
    return "Approved", None


def eval_loop_pass_counter(inp):
    remaining, step = inp.get("remaining"), inp.get("step")
    if not is_strict_int(remaining) or remaining < 0:
        return None, "ERR_NEGATIVE_REMAINING"
    if remaining == 0:
        return 0, None
    if not is_strict_int(step) or step <= 0:
        return None, "ERR_INFINITE_LOOP_RISK"
    return (remaining + step - 1) // step, None


def eval_early_exit_search(inp):
    items, target = inp.get("items"), inp.get("target")
    if not isinstance(items, list) or not isinstance(target, str) or not target:
        return None, "ERR_INVALID_SEARCH_INPUT"
    for index, value in enumerate(items):
        if value == target:
            return {"found": True, "matchIndex": index, "passesUsed": index + 1}, None
    return {"found": False, "matchIndex": -1, "passesUsed": len(items)}, None


EVALUATORS = {
    "sequence-guard-contract": eval_sequence_guard,
    "threshold-and-not-contract": eval_threshold_and_not,
    "fixture-quiz-badge-tiers": eval_quiz_badge_tiers,
    "fixture-lab-loan-eligibility": eval_lab_loan_eligibility,
    "fixture-loop-pass-counter": eval_loop_pass_counter,
    "fixture-early-exit-search": eval_early_exit_search,
    "fixture-booking-capacity": eval_booking_capacity,
    "fixture-quiz-threshold": eval_quiz_threshold,
    "fixture-library-checkout": eval_library_checkout,
    "fixture-booking-with-permission": eval_booking_with_permission,
    "fixture-quiz-scorer": eval_quiz_scorer,
    "fixture-threshold-comparison": eval_threshold_comparison,
    "fixture-grade-tier-order": eval_grade_tier_order,
    "fixture-list-filter-count": eval_list_filter_count,
    "fixture-map-lookup-default": eval_map_lookup_default,
    "fixture-list-count-cross-lang": eval_list_count_cross_lang,
    "fixture-multi-lang-booking-port": eval_multi_lang_booking_port,
    "fixture-capacity-bounds": eval_capacity_bounds,
    "fixture-empty-single-list": eval_empty_single_list,
    "fixture-extended-group-booking": eval_extended_group_booking,
    "fixture-lab-equipment-loan": eval_lab_equipment_loan,
    "fixture-waitlist-promoter": eval_waitlist_promoter,
    "fixture-attendance-eligibility": eval_attendance_eligibility,
}


def main() -> int:
    suites = json.loads(Path(__file__).with_name("cases.json").read_text(encoding="utf-8"))
    total_suites = 0
    total_cases = 0
    passed_cases = 0
    failures = []

    for suite in suites:
        fid = suite["fixtureId"]
        fn = EVALUATORS.get(fid)
        if fn is None:
            failures.append(f"{fid}: no Python evaluator registered")
            continue
        total_suites += 1
        for case in suite["cases"]:
            total_cases += 1
            actual_val, actual_err = fn(case["input"])
            expected_err = case.get("expectedError")
            if expected_err is not None:
                ok = actual_err == expected_err
            else:
                ok = actual_err is None and actual_val == case.get("expected") and type(actual_val) is type(case.get("expected"))
            if ok:
                passed_cases += 1
            else:
                failures.append(
                    f"{fid}.{case['caseId']}: expected ({case.get('expected')}, err={expected_err}), got ({actual_val}, err={actual_err})"
                )

    result = {
        "runtime": f"python3 {sys.version.split()[0]}",
        "totalSuites": total_suites,
        "totalCases": total_cases,
        "passedCases": passed_cases,
        "failedCases": len(failures),
        "failures": failures,
    }
    print(json.dumps(result))
    return 0 if len(failures) == 0 and total_suites == len(suites) else 1


if __name__ == "__main__":
    raise SystemExit(main())
