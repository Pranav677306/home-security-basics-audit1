#!/usr/bin/env python3
"""A small offline helper for recording a home security audit.

This program does not scan networks, access accounts, or collect passwords.
It helps the auditor record whether each security control was reviewed.
"""
import json
from pathlib import Path

DATA_FILE = Path(__file__).parent / "data" / "audit_items.json"


def load_items():
    """Load the checklist items from the local JSON file."""
    with DATA_FILE.open(encoding="utf-8") as file:
        return json.load(file)


def main():
    items = load_items()
    reviewed = []
    print("\nHOME SECURITY BASICS AUDIT")
    print("Only review devices with the owner's permission.\n")
    for number, item in enumerate(items, start=1):
        print(f"{number}. {item['category']}: {item['control']}")
        answer = input("Reviewed and satisfactory? (y/n/skip): ").strip().lower()
        if answer in {"y", "n"}:
            reviewed.append({
                "category": item["category"],
                "control": item["control"],
                "result": "Satisfactory" if answer == "y" else "Needs attention"
            })
    print("\nSUMMARY")
    for entry in reviewed:
        print(f"- {entry['category']}: {entry['result']} — {entry['control']}")
    print(f"\nReviewed {len(reviewed)} of {len(items)} controls.")
    print("Do not enter or save passwords or other secrets.")


if __name__ == "__main__":
    main()
