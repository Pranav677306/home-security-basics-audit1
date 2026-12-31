// Checklist content for the Home Security Basics Audit.
window.auditItems = [
  { id: "router-admin", group: "Router", title: "Router admin password is not the factory default", help: "Ask the router owner to check the admin settings. Never record the password in this project." },
  { id: "wifi-encryption", group: "Router", title: "Wi-Fi uses WPA2-Personal or WPA3-Personal", help: "Review the wireless security setting in the router's official admin interface." },
  { id: "wifi-password", group: "Router", title: "Wi-Fi password is unique and difficult to guess", help: "Do not write the password here. The owner should update it if it is weak or reused." },
  { id: "firmware", group: "Router", title: "Router firmware is up to date", help: "Check the manufacturer's official update page or the router's update screen." },
  { id: "wps", group: "Router", title: "WPS is disabled if it is not needed", help: "Review this setting with the router owner; do not change it without permission." },
  { id: "screen-lock", group: "Devices", title: "Phones and computers have a screen lock", help: "Use a PIN, password, or supported biometric unlock." },
  { id: "device-updates", group: "Devices", title: "Operating system and apps are updated", help: "Use the device's built-in update settings and official app store." },
  { id: "unused-apps", group: "Devices", title: "Unused or untrusted apps have been reviewed", help: "Remove only apps the device owner confirms are no longer needed." },
  { id: "unique-passwords", group: "Accounts", title: "Important accounts use unique passwords", help: "Never collect or store the actual passwords in this audit." },
  { id: "two-factor", group: "Accounts", title: "Two-factor authentication is enabled on important accounts", help: "Enable it with the account owner, using the service's official security settings." },
  { id: "recovery", group: "Accounts", title: "Account recovery details are current", help: "The owner should review recovery email and phone details privately." },
  { id: "phishing", group: "Awareness", title: "Family members know to check suspicious links", help: "Verify unexpected messages through a separate trusted channel." }
];
