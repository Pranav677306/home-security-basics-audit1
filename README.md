# Home Security Basics Audit

A beginner-friendly, permission-based cybersecurity project for reviewing common home Wi-Fi, device, and account security practices. It was created for a Week 1 internship task and is intended for awareness and defensive auditing.

## What the project includes

- A browser-based security checklist with 12 review items.
- Progress tracking and a downloadable plain-text audit summary.
- A five-item action log for recording real findings and authorised fixes.
- An offline Python checklist helper.
- A Python Markdown report generator.
- A family-friendly digital safety guide and an audit report template.

## How to run the web checklist

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Mark an item only after checking it with the device owner's permission.
4. Record verified findings and authorised corrective actions in the action log.
5. Select **Download audit summary** to save a text summary.

No server or external library is required for the web checklist.

## How to run the Python helper

Use Python 3.9 or later. From the project folder, run:

```bash
python audit_helper.py
```

The helper reads `data/audit_items.json` and asks you to mark controls as satisfactory, needing attention, or skipped. It does not scan a network or connect to any account.

To see the report generator example, run:

```bash
python report_template.py
```

## Safety and privacy

Only review devices and accounts when the owner has given permission. Do not attempt to access another person's account, guess passwords, scan networks, or change router settings without approval. Never put passwords, one-time codes, recovery codes, private IP details, or personal account information in this repository. Redact screenshots before publishing.

## Project limitations

This project is a checklist and documentation aid, not a vulnerability scanner or a guarantee that a home network is secure. Findings must be based on actual observations. The example report contains placeholders and must be completed with genuine results.

## Suggested future improvements

Possible improvements include exporting a PDF report, adding a date and reviewer field, and adding a clear status filter. Any future feature should continue to avoid collecting secrets or performing unauthorised network activity.

## Author

[Pranav Patil]  
[https://github.com/Pranav677306]
