#!/usr/bin/env python3
"""Generate a simple Markdown report from manually verified audit findings."""
from datetime import date


def build_report(auditor, device_types, findings):
    """Return a Markdown report; findings must be verified by the auditor."""
    lines = [
        "# Home Security Basics Audit Report",
        f"**Auditor:** {auditor}",
        f"**Date:** {date.today().isoformat()}",
        f"**Devices reviewed:** {', '.join(device_types)}",
        "",
        "## Verified findings and corrective actions",
    ]
    if not findings:
        lines.append("No findings have been entered yet.")
    for number, finding in enumerate(findings, start=1):
        lines.extend([
            f"### Finding {number}: {finding['issue']}",
            f"- **Risk/impact:** {finding['impact']}",
            f"- **Action with permission:** {finding['action']}",
            f"- **Verification:** {finding['verification']}",
            ""
        ])
    lines.extend([
        "## Privacy and scope",
        "This review was limited to devices and accounts whose owners gave permission.",
        "No passwords, recovery codes, or private account information are included.",
        "",
        "## Conclusion",
        "Keep router firmware, device software, passwords, and account security settings under regular review."
    ])
    return "\n".join(lines)


if __name__ == "__main__":
    sample = [{
        "issue": "[Enter a verified issue]",
        "impact": "[Explain the possible security impact]",
        "action": "[Describe the authorised corrective action]",
        "verification": "[Describe how you confirmed the change]"
    }]
    print(build_report("[Your name]", ["Home router", "Personal devices"], sample))
