import json
from pathlib import Path


def can_book(free_seats: int) -> bool:
    return free_seats > 0


def verify_contract() -> None:
    cases = json.loads(Path(__file__).with_name("cases.json").read_text())
    for case in cases:
        seats, expected = case["freeSeats"], case["expected"]
        actual = can_book(seats)
        if actual != expected:
            raise AssertionError(f"can_book({seats}): expected {expected}, got {actual}")
        print(f"PASS can_book({seats}) -> {actual}")


if __name__ == "__main__":
    verify_contract()
