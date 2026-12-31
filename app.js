const checklist = document.querySelector("#checklist");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const actionLog = document.querySelector("#action-log");

function renderChecklist() {
  checklist.innerHTML = "";
  window.auditItems.forEach((item) => {
    const label = document.createElement("label");
    label.className = "check-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.dataset.id = item.id;
    checkbox.addEventListener("change", updateProgress);
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = `${item.group}: ${item.title}`;
    const help = document.createElement("small");
    help.textContent = item.help;
    copy.append(title, help);
    label.append(checkbox, copy);
    checklist.append(label);
  });
  updateProgress();
}

function updateProgress() {
  const total = window.auditItems.length;
  const checked = checklist.querySelectorAll("input:checked").length;
  progressLabel.textContent = `${checked} of ${total} checked`;
  progressBar.style.width = `${(checked / total) * 100}%`;
}

function renderActionLog() {
  for (let i = 1; i <= 5; i += 1) {
    const row = document.createElement("div");
    row.className = "action-row";
    const issue = document.createElement("label");
    issue.textContent = `Issue ${i} — verified finding`;
    issue.htmlFor = `issue-${i}`;
    const input = document.createElement("input");
    input.id = `issue-${i}`;
    input.placeholder = "Example: Router firmware was outdated";
    input.maxLength = 160;
    const fix = document.createElement("input");
    fix.id = `fix-${i}`;
    fix.placeholder = "Action taken with owner's permission";
    fix.maxLength = 160;
    fix.setAttribute("aria-label", `Fix for issue ${i}`);
    const hint = document.createElement("small");
    hint.textContent = "Leave blank until you have verified and addressed a real issue.";
    row.append(issue, input, fix, hint);
    actionLog.append(row);
  }
}

function downloadSummary() {
  const checked = [...checklist.querySelectorAll("input:checked")].map((box) => {
    const item = window.auditItems.find((entry) => entry.id === box.dataset.id);
    return `- ${item.group}: ${item.title}`;
  });
  const actions = [];
  for (let i = 1; i <= 5; i += 1) {
    const issue = document.querySelector(`#issue-${i}`).value.trim();
    const fix = document.querySelector(`#fix-${i}`).value.trim();
    if (issue || fix) actions.push(`${i}. Finding: ${issue || "Not recorded"}\n   Fix: ${fix || "Not recorded"}`);
  }
  const report = [
    "HOME SECURITY BASICS AUDIT — SUMMARY",
    `Date: ${new Date().toLocaleDateString()}`,
    "",
    "CHECKED ITEMS:",
    ...(checked.length ? checked : ["- No items marked yet."]),
    "",
    "FIVE-ISSUE ACTION LOG:",
    ...(actions.length ? actions : ["No verified findings recorded yet."]),
    "",
    "Privacy reminder: no passwords or private account details should be included."
  ].join("\n");
  const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "home-security-audit-summary.txt";
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector("#reset-button").addEventListener("click", () => {
  checklist.querySelectorAll("input").forEach((box) => { box.checked = false; });
  updateProgress();
});
document.querySelector("#download-button").addEventListener("click", downloadSummary);
renderChecklist();
renderActionLog();
