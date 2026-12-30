export interface SecurityVisualNode {
  label: string;
  sub?: string;
  tone?: 'accent' | 'ok' | 'warn' | 'muted';
}

export interface SecurityTopic {
  id: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  keyPoints: string[];
  code: string;
  codeLabel: string;
  interviewTip: string;
  visual: {
    title: string;
    flow: SecurityVisualNode[];
    caption: string;
  };
  analogy: string;
  oneLiners: { q: string; a: string }[];
  interviewQA?: { q: string; a: string; tag: string; level?: 'Basic' | 'Advanced'; tip?: string }[];
}

export const SECURITY_TOPICS: SecurityTopic[] = [
  // ─── Module 1: Security Fundamentals ───
  {
    id: 1,
    category: '1. Security Fundamentals',
    level: 'Beginner',
    title: 'CIA Triad, AAA & Defense in Depth',
    summary:
      'The **CIA Triad** (Confidentiality, Integrity, Availability) is the core model for every IT security decision. **AAA** (Authentication, Authorization, Accounting) controls identity and access, while **Defense in Depth** layers independent controls so one failure never exposes the whole system.',
    keyPoints: [
      '**Confidentiality**: Keep secrets hidden from unauthorized users (encryption, MFA, ACLs).',
      '**Integrity**: Ensure data is not altered improperly (SHA-256 hashes, digital signatures, Git commits).',
      '**Availability**: Keep systems reachable when needed (backups, redundancy, DDoS protection, rate limiting).',
      '**AAA**: **AuthN** verifies *who* you are, **AuthZ** checks *what* you can do, **Accounting** logs *what* you did.',
      '**Defense in Depth**: Combine perimeter firewall, host hardening, app validation, encryption, and monitoring.',
    ],
    code: `# Quick mapping: Control -> Security Goal
Confidentiality -> AES-256, TLS 1.3, RBAC, MFA
Integrity       -> SHA-256 checksum, HMAC, signed Git commits
Availability    -> Load balancing, rate limiting, 3-2-1 backups
AuthN           -> Password + TOTP / SSO (OIDC/SAML)
AuthZ           -> Least privilege roles & NTFS/Linux ACLs
Accounting      -> Centralized audit logs / SIEM`,
    codeLabel: 'Security Map',
    interviewTip:
      'When given a scenario ("How would you protect an internal API?"), structure your answer around CIA + Defense in Depth: network, identity, app code, data, and logging.',
    visual: {
      title: 'Layered Security Model',
      flow: [
        { label: 'Confidentiality', sub: 'Encryption · MFA', tone: 'accent' },
        { label: 'Integrity', sub: 'Hashing · Signatures', tone: 'ok' },
        { label: 'Availability', sub: 'Backups · Redundancy', tone: 'warn' },
        { label: 'AAA Logging', sub: 'Who · What · Audit', tone: 'muted' },
      ],
      caption: 'Every security control protects one or more pillars of the CIA Triad and leaves an auditable trail.',
    },
    analogy:
      'Like protecting a bank vault: locked door (Confidentiality), tamper-evident seals on cash bags (Integrity), backup generator so ATMs stay online (Availability), and ID badge + security cameras (AAA).',
    oneLiners: [
      {
        q: 'Authentication vs Authorization?',
        a: 'Authentication proves identity ("who are you?"); Authorization enforces permissions ("what are you allowed to access?").',
      },
      {
        q: 'Why is Defense in Depth important?',
        a: 'If one layer fails (e.g., a phishing email bypasses email filtering), MFA, least privilege, and monitoring still stop the breach.',
      },
    ],
  },
  {
    id: 2,
    category: '1. Security Fundamentals',
    level: 'Beginner',
    title: 'Threats, Vulnerabilities, Risk & Security Controls',
    summary:
      'Security teams prioritize work by understanding **Risk**: `Risk = Threat × Vulnerability × Impact`. **Controls** reduce risk and are classified by *when* they act (Preventive, Detective, Corrective, Deterrent).',
    keyPoints: [
      '**Asset**: Anything valuable (source code, credentials, customer DB, servers).',
      '**Vulnerability**: A weakness (unpatched OS, hardcoded API key, missing input validation).',
      '**Threat**: A potential danger exploiting a weakness (attacker, ransomware, insider error).',
      '**Control Types**: **Preventive** (firewall, MFA), **Detective** (IDS, SIEM logs), **Corrective** (patching, backups), **Deterrent** (warning banners).',
      '**Risk Treatments**: Mitigate (fix), Transfer (cyber insurance), Accept (document & sign off), Avoid (stop risky feature).',
    ],
    code: `# Example Risk Assessment Entry (Documentation)
Asset:        Production API Server
Vulnerability: Outdated OpenSSH package (CVE-2024-XXXX)
Threat:       Remote unauthenticated attacker
Likelihood:   High (public exploit exists)
Impact:       Critical (potential RCE / data exposure)
Risk Level:   Critical
Control:      Preventive + Corrective -> Patch OpenSSH & restrict SSH to VPN`,
    codeLabel: 'Risk Log',
    interviewTip:
      'Security is about *risk reduction*, not 100% perfection. Always explain how you prioritize Critical/High findings first based on exploitability and business impact.',
    visual: {
      title: 'Risk Formula & Action',
      flow: [
        { label: 'Vulnerability', sub: 'Weakness in code/OS', tone: 'warn' },
        { label: 'Threat', sub: 'Attacker / malware', tone: 'warn' },
        { label: 'Impact', sub: 'Data loss / downtime', tone: 'muted' },
        { label: 'Control', sub: 'Mitigate / Patch / Log', tone: 'ok' },
      ],
      caption: 'Removing the vulnerability (patching/hardening) or adding a preventive control lowers total risk.',
    },
    analogy:
      'An unlocked window is a **vulnerability**, a burglar is a **threat**, losing jewelry is the **impact**, a lock is a **preventive control**, and a motion alarm is a **detective control**.',
    oneLiners: [
      {
        q: 'Difference between Preventive and Detective control?',
        a: 'Preventive stops an incident before it happens (firewall, RBAC); Detective spots it while/after it happens (SIEM alert, file integrity monitor).',
      },
      {
        q: 'What is Zero-Day vulnerability?',
        a: 'A flaw unknown to the vendor with no official patch available yet—mitigated with WAF rules, network segmentation, and monitoring.',
      },
    ],
  },
  {
    id: 3,
    category: '1. Security Fundamentals',
    level: 'Beginner',
    title: 'Cryptography Basics: Hashing, Encryption & TLS',
    summary:
      '**Encoding** changes format (reversible, NO security—e.g. Base64). **Hashing** is one-way for integrity (SHA-256). **Encryption** is reversible with a key for confidentiality (AES symmetric, RSA/ECC asymmetric).',
    keyPoints: [
      '**Base64 is NOT encryption**: Anyone can decode it instantly.',
      '**Hashing** (SHA-256, SHA-3): Fixed-length fingerprint. Use **Argon2/bcrypt/scrypt** (slow + salted) for passwords—never plain SHA-256 or MD5.',
      '**Symmetric** (AES-256): Same key encrypts & decrypts. Very fast; great for data at rest.',
      '**Asymmetric** (RSA, Ed25519): Public key encrypts/verifies, Private key decrypts/signs. Solves key exchange.',
      '**TLS/HTTPS**: Uses asymmetric crypto (certificates) for the handshake, then switches to fast symmetric encryption (AES-GCM) for traffic.',
    ],
    code: `import hashlib, base64

# 1. Encoding (NOT secure!)
encoded = base64.b64encode(b"secret").decode()  # 'c2VjcmV0'

# 2. Integrity Hash (SHA-256)
digest = hashlib.sha256(b"config.yaml").hexdigest()
print("SHA-256:", digest)

# 3. Verify file wasn't tampered with
expected = digest
assert hashlib.sha256(b"config.yaml").hexdigest() == expected`,
    codeLabel: 'Python',
    interviewTip:
      'A classic interview trap is "How do you decrypt a SHA-256 hash?" — The right answer: you cannot! Hashing is one-way.',
    visual: {
      title: 'How HTTPS / TLS Works',
      flow: [
        { label: 'Client Hello', sub: 'TLS version & ciphers', tone: 'muted' },
        { label: 'Server Cert', sub: 'CA-signed public key', tone: 'accent' },
        { label: 'Key Exchange', sub: 'Asymmetric (ECDHE)', tone: 'warn' },
        { label: 'Encrypted Traffic', sub: 'Fast AES-256-GCM', tone: 'ok' },
      ],
      caption: 'TLS combines asymmetric crypto for trust/key exchange with symmetric crypto for speed.',
    },
    analogy:
      'Hashing is like turning a potato into mashed potatoes (one-way). Symmetric encryption is a padlock where both friends hold a copy of the same key. Asymmetric encryption is a mailbox: anyone can drop mail in (public key), only you can unlock it (private key).',
    oneLiners: [
      {
        q: 'Encryption vs Hashing vs Encoding?',
        a: 'Encoding is for format (Base64), Hashing is one-way for integrity (SHA-256), Encryption is two-way with a key for confidentiality (AES/RSA).',
      },
      {
        q: 'Why salt passwords before hashing?',
        a: 'A unique random salt per user ensures identical passwords produce different hashes, defeating rainbow tables.',
      },
    ],
  },
  {
    id: 4,
    category: '1. Security Fundamentals',
    level: 'Beginner',
    title: 'Network Security: Ports, Firewalls, DNS & VPNs',
    summary:
      'Understanding core ports and network boundaries helps you lock down servers, read firewall rules, and spot suspicious outbound traffic immediately.',
    keyPoints: [
      'Key Ports: **22** (SSH), **53** (DNS), **80** (HTTP), **443** (HTTPS), **445** (SMB), **3306** (MySQL), **3389** (RDP), **5432** (PostgreSQL).',
      '**Firewall**: Filters traffic by IP, port, protocol, and state (Stateful tracks active connections). Default-deny inbound is best practice.',
      '**Network Segmentation / DMZ**: Put public-facing servers (web) in a DMZ, and keep databases inside a private subnet with zero public internet access.',
      '**VPN**: Creates an encrypted tunnel (WireGuard / IPsec) for remote admin access instead of exposing SSH/RDP to `0.0.0.0/0`.',
    ],
    code: `# Check listening ports on Linux
ss -tulnp

# Check listening ports on Windows (PowerShell)
Get-NetTCPConnection -State Listen | Select LocalAddress, LocalPort, OwningProcess

# Good firewall rule mindset:
# DENY inbound ALL by default
# ALLOW inbound 443/tcp from 0.0.0.0/0  (web app)
# ALLOW inbound 22/tcp  from 10.0.0.0/8 (VPN subnet only)`,
    codeLabel: 'Linux / PowerShell',
    interviewTip:
      'Never expose RDP (3389), SSH (22), SMB (445), or database ports (3306/5432) directly to the public internet—always put them behind a VPN or bastion host.',
    visual: {
      title: 'Segmented Network Flow',
      flow: [
        { label: 'Internet', sub: 'Untrusted traffic', tone: 'warn' },
        { label: 'Firewall / WAF', sub: 'Allow 443 only', tone: 'accent' },
        { label: 'DMZ Subnet', sub: 'Web / API servers', tone: 'muted' },
        { label: 'Private Subnet', sub: 'DB (no public IP)', tone: 'ok' },
      ],
      caption: 'Layered subnets stop an attacker who compromises a web server from jumping freely to the DB.',
    },
    analogy:
      'A firewall is the building security desk checking visitor passes (ports/IPs). A VPN is an armored underground tunnel straight to the office.',
    oneLiners: [
      {
        q: 'HTTP (80) vs HTTPS (443)?',
        a: 'HTTP sends plaintext; HTTPS encrypts traffic in transit with TLS, preventing eavesdropping and tampering.',
      },
      {
        q: 'Stateful vs Stateless firewall?',
        a: 'Stateless checks each packet alone against ACL rules; Stateful tracks connection state and allows valid return traffic automatically.',
      },
    ],
  },

  // ─── Module 2: Secure Coding Practices ───
  {
    id: 5,
    category: '2. Secure Coding Practices',
    level: 'Beginner',
    title: 'Input Validation & Injection Prevention (SQLi, XSS, Cmd)',
    summary:
      'Most web vulnerabilities happen because **untrusted user input** is mixed directly into code (SQL query, HTML page, or OS shell command). Always validate inputs strictly and separate **data** from **code**.',
    keyPoints: [
      '**Input Validation**: Use **allow-lists** (check type, length, format, range) on the *server side*—client-side validation is easily bypassed.',
      '**SQL Injection (SQLi)**: Never concatenate strings into SQL. Always use **parameterized queries / prepared statements**.',
      '**XSS (Cross-Site Scripting)**: Escape/encode untrusted text before rendering in HTML; avoid `innerHTML` / `dangerouslySetInnerHTML`. Add a `Content-Security-Policy` (CSP).',
      '**Command Injection**: Avoid `os.system()` or `subprocess.run(..., shell=True)` with user input. Pass an argument list with `shell=False`.',
    ],
    code: `import sqlite3, subprocess

# BAD: SQL Injection vulnerable
# cursor.execute(f"SELECT * FROM users WHERE name = '{user_input}'")

# GOOD: Parameterized query
conn = sqlite3.connect("app.db")
conn.execute("SELECT id, name FROM users WHERE name = ?", (user_input,))

# BAD: Command Injection vulnerable
# subprocess.run(f"ping -c 1 {host}", shell=True)

# GOOD: Argument list with shell=False
subprocess.run(["ping", "-c", "1", host], shell=False, check=True)`,
    codeLabel: 'Python',
    interviewTip:
      'Always say "allow-list validation + parameterized queries / output encoding" instead of "block bad words like SELECT or <script>". Block-lists are trivially bypassed.',
    visual: {
      title: 'Safe Input Pipeline',
      flow: [
        { label: 'Untrusted Input', sub: 'Query / Body / Header', tone: 'warn' },
        { label: 'Allow-list Validate', sub: 'Type · Length · Regex', tone: 'accent' },
        { label: 'Parameterize / Escape', sub: 'Data ≠ Code', tone: 'ok' },
        { label: 'Safe Execution', sub: 'DB / HTML / Shell', tone: 'ok' },
      ],
      caption: 'Treat all external input as hostile until validated and properly parameterized or encoded.',
    },
    analogy:
      'Parameterized queries are like a fill-in-the-blank form where the user can only write their name inside the box—they cannot rewrite the contract sentence itself.',
    oneLiners: [
      {
        q: 'Best defense against SQL Injection?',
        a: 'Parameterized queries (prepared statements) or safe ORM methods that strictly separate SQL code from data values.',
      },
      {
        q: 'Stored vs Reflected XSS?',
        a: 'Stored XSS saves the malicious script in the database (affects all viewers); Reflected XSS bounces off a URL/query param to a victim clicking a link.',
      },
    ],
  },
  {
    id: 6,
    category: '2. Secure Coding Practices',
    level: 'Intermediate',
    title: 'Authentication, Password Hashing, Sessions & JWT',
    summary:
      'Broken authentication lets attackers impersonate users. Secure login systems hash passwords with slow adaptive algorithms, protect session tokens, enforce rate limiting, and support MFA.',
    keyPoints: [
      '**Password Storage**: Use **Argon2id** (preferred), **bcrypt**, or **scrypt**. Never store plaintext or fast hashes (MD5/SHA-1/plain SHA-256).',
      '**Brute-Force Protection**: Add rate limiting, exponential backoff, or account lockout + generic error messages (`"Invalid email or password"`—never reveal if email exists).',
      '**Session Cookies**: Set `HttpOnly` (blocks JS/XSS theft), `Secure` (HTTPS only), and `SameSite=Lax/Strict` (mitigates CSRF).',
      '**JWT Best Practices**: Always verify signature & algorithm (`alg` allow-list), keep expiration (`exp`) short, never store secrets inside the payload (it is only Base64-encoded!).',
    ],
    code: `# Express / Node.js secure session cookie flags
res.cookie("session_id", token, {
  httpOnly: true,   // JS cannot read via document.cookie
  secure: true,     // Sent only over HTTPS
  sameSite: "lax",  // Protects against most CSRF
  maxAge: 3600000   // 1 hour TTL
});

# Python password hashing example (bcrypt)
import bcrypt
hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt(rounds=12))
is_valid = bcrypt.checkpw(password.encode(), hashed)`,
    codeLabel: 'JS / Python',
    interviewTip:
      'Mention `HttpOnly`, `Secure`, and `SameSite` flags whenever cookies/sessions come up—it immediately shows practical secure coding fluency.',
    visual: {
      title: 'Hardened Auth Flow',
      flow: [
        { label: 'Rate Limit', sub: 'Stop brute force', tone: 'warn' },
        { label: 'Argon2 / bcrypt', sub: 'Salted slow verify', tone: 'accent' },
        { label: 'MFA Check', sub: 'TOTP / Passkey', tone: 'ok' },
        { label: 'Secure Token', sub: 'HttpOnly · Short TTL', tone: 'ok' },
      ],
      caption: 'Combining rate limiting, slow hashing, MFA, and short-lived tokens closes most account takeover paths.',
    },
    analogy:
      'Storing a password hash is like keeping a fingerprint on file instead of a photocopy of someone’s house key. Adding `HttpOnly` keeps the wristband locked inside the browser pocket so malicious scripts can’t grab it.',
    oneLiners: [
      {
        q: 'Why is JWT payload unsafe for secrets?',
        a: 'JWT payloads are Base64URL-encoded, NOT encrypted. Anyone holding the token can decode and read all claims.',
      },
      {
        q: 'What does HttpOnly prevent?',
        a: 'It prevents client-side JavaScript (`document.cookie`) from reading the cookie, protecting sessions from XSS token theft.',
      },
    ],
  },
  {
    id: 7,
    category: '2. Secure Coding Practices',
    level: 'Intermediate',
    title: 'Access Control, Least Privilege & IDOR Prevention',
    summary:
      'Even after a user logs in, every API endpoint must verify they are **authorized** to touch that exact resource. **Broken Access Control** is #1 on the OWASP Top 10.',
    keyPoints: [
      '**Principle of Least Privilege (PoLP)**: Give users, scripts, and services *only* the minimum permissions required for their job.',
      '**RBAC vs ABAC**: Role-Based Access Control grants permissions by role (`admin`, `analyst`, `viewer`); Attribute-Based adds context (department, owner, time, IP).',
      '**IDOR (Insecure Direct Object Reference)**: Changing `/api/orders/101` to `/api/orders/102` should return `403 Forbidden` unless the logged-in user owns order 102.',
      '**Deny by Default**: Check authorization on the *server* for every request—never trust hidden buttons or `isAdmin: true` from the client.',
    ],
    code: `# BAD: Only checks authentication, NOT ownership (IDOR!)
@app.get("/api/invoices/<int:invoice_id>")
def get_invoice(invoice_id):
    return db.get_invoice(invoice_id)

# GOOD: Enforce ownership server-side
@app.get("/api/invoices/<int:invoice_id>")
def get_invoice(invoice_id):
    inv = db.get_invoice(invoice_id)
    if not inv:
        return {"error": "Not found"}, 404
    if inv.owner_id != current_user.id and current_user.role != "admin":
        return {"error": "Forbidden"}, 403
    return inv`,
    codeLabel: 'Python',
    interviewTip:
      'When asked about the #1 web vulnerability today, name **Broken Access Control** and give a quick IDOR example + fix.',
    visual: {
      title: 'Server-Side Authorization Gate',
      flow: [
        { label: 'Request', sub: 'GET /invoices/102', tone: 'muted' },
        { label: 'AuthN Check', sub: 'Valid user session?', tone: 'accent' },
        { label: 'AuthZ / Owner', sub: 'owner_id == user.id?', tone: 'warn' },
        { label: '200 or 403', sub: 'Deny by default', tone: 'ok' },
      ],
      caption: 'Checking ownership on every request stops horizontal privilege escalation (IDOR).',
    },
    analogy:
      'Authentication gets you through the hotel lobby; Authorization makes sure your keycard only opens Room 304 and not Room 305 (IDOR).',
    oneLiners: [
      {
        q: 'Horizontal vs Vertical Privilege Escalation?',
        a: 'Horizontal: User A accesses User B’s data (IDOR). Vertical: Normal user gains Admin privileges.',
      },
      {
        q: 'What HTTP code for missing auth vs wrong permissions?',
        a: '`401 Unauthorized` means not logged in / invalid token; `403 Forbidden` means authenticated but not allowed.',
      },
    ],
  },
  {
    id: 8,
    category: '2. Secure Coding Practices',
    level: 'Intermediate',
    title: 'Secrets Management, Safe Errors & OWASP Top 10',
    summary:
      'Never hardcode API keys, database passwords, or private keys in source code. Return safe, generic error messages to users while logging detailed diagnostics securely server-side.',
    keyPoints: [
      '**Secrets**: Load from environment variables or a secret manager (Vault, AWS Secrets Manager, Azure Key Vault). Never commit `.env` files.',
      '**Error Handling**: Never return stack traces, SQL errors, or internal paths to the client—they help attackers map your system.',
      '**Dependency Hygiene**: Keep packages updated and scan with `pip-audit`, `npm audit`, or Dependabot/Snyk.',
      '**OWASP Top 10 Highlights**: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Auth Failures.',
    ],
    code: `import os, logging

# BAD: Hardcoded secret
# DB_PASS = "SuperSecret123!"

# GOOD: Read from environment / secret store
DB_PASS = os.environ.get("DB_PASS")
if not DB_PASS:
    raise RuntimeError("Missing required DB_PASS environment variable")

# GOOD: Log detail internally, return safe message externally
try:
    process_payment()
except Exception:
    logging.exception("Payment failed")  # Never log passwords/tokens!
    return {"error": "Internal error. Reference ID logged."}, 500`,
    codeLabel: 'Python',
    interviewTip:
      'Be ready to explain what to do if a secret IS accidentally committed to Git: **1) Rotate/revoke immediately**, 2) remove from repo history, 3) audit usage logs.',
    visual: {
      title: 'Secrets Lifecycle',
      flow: [
        { label: 'Secret Manager', sub: 'Vault / Env Vars', tone: 'accent' },
        { label: 'Pre-commit Scan', sub: 'Block keys in Git', tone: 'ok' },
        { label: 'Safe Error Log', sub: 'No stack traces/PII', tone: 'muted' },
        { label: 'Auto Rotation', sub: 'Short-lived creds', tone: 'ok' },
      ],
      caption: 'Keep secrets out of code, out of logs, and rotate them regularly.',
    },
    analogy:
      'Hardcoding a password in Git is like taping your house key to the front door—even if you take it down later, someone may have taken a photo (commit history).',
    oneLiners: [
      {
        q: 'First step if an API key is pushed to GitHub?',
        a: 'Immediately revoke/rotate the key in the provider dashboard—deleting the commit alone does NOT invalidate a leaked key.',
      },
      {
        q: 'What should NEVER appear in application logs?',
        a: 'Passwords, API keys, session tokens, JWTs, credit card numbers, and sensitive personal data (PII).',
      },
    ],
  },

  // ─── Module 3: Security Scripting & Automation ───
  {
    id: 9,
    category: '3. Scripting & Automation',
    level: 'Intermediate',
    title: 'Python for Security: Log Parsing & File Integrity',
    summary:
      'Python is the go-to language for security automation: parsing auth logs to detect brute-force IPs, verifying SHA-256 file integrity, and validating configs.',
    keyPoints: [
      'Use `pathlib` + `hashlib` with chunked reads to hash large files safely without blowing up RAM.',
      'Use `re` and `collections.Counter` to spot repeated failed logins (`Failed password`) by IP.',
      'Always handle missing files/permissions gracefully (`try/except`) and add timeouts on HTTP calls (`requests.get(..., timeout=10)`).',
      'Use `hmac.compare_digest()` when comparing hashes or tokens to prevent **timing attacks**.',
    ],
    code: `import re, hashlib
from collections import Counter

# 1. Detect top IPs with failed SSH logins
pattern = re.compile(r"Failed password.*from (\\d+\\.\\d+\\.\\d+\\.\\d+)")
counts = Counter()
with open("/var/log/auth.log", "r", encoding="utf-8", errors="ignore") as f:
    for line in f:
        if m := pattern.search(line):
            counts[m.group(1)] += 1

for ip, n in counts.most_common(5):
    if n >= 5:
        print(f"ALERT: {ip} had {n} failed logins")

# 2. Chunked SHA-256 File Integrity Check
def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()`,
    codeLabel: 'Python',
    interviewTip:
      'Interviewers often ask a small scripting question like "Find IPs with >5 failed logins in a log file." Memorizing `Counter` + regex pattern solves it cleanly in 6 lines.',
    visual: {
      title: 'Python Log Triage Pipeline',
      flow: [
        { label: 'auth.log', sub: 'Raw log lines', tone: 'muted' },
        { label: 'Regex Parse', sub: 'Extract source IP', tone: 'accent' },
        { label: 'Counter', sub: 'Aggregate failures', tone: 'warn' },
        { label: 'Threshold Alert', sub: 'Flag IPs >= 5 fails', tone: 'ok' },
      ],
      caption: 'Stream logs line-by-line so scripts stay fast even on gigabyte log files.',
    },
    analogy:
      'A log-parsing script is like a security guard skimming a 10,000-page visitor sign-in book in 1 second and highlighting anyone who tried the wrong badge 5 times.',
    oneLiners: [
      {
        q: 'Why read files in chunks when hashing?',
        a: 'To avoid loading huge multi-GB files completely into memory (prevents OOM crashes).',
      },
      {
        q: 'Why use `hmac.compare_digest()`?',
        a: 'It runs in constant time, preventing attackers from guessing secrets byte-by-byte via response timing.',
      },
    ],
  },
  {
    id: 10,
    category: '3. Scripting & Automation',
    level: 'Intermediate',
    title: 'Bash Scripting for Linux Security Audits',
    summary:
      'Bash scripts let you quickly audit Linux hosts: find world-writable files, check open ports, inspect `sudo` users, and triage auth logs with standard CLI tools.',
    keyPoints: [
      'Start hardened Bash scripts with `set -euo pipefail` so errors fail fast instead of continuing silently.',
      'Always quote variables (`"$file"`) to prevent word-splitting and injection bugs.',
      '`grep` / `awk` / `sort` / `uniq -c` form a fast Unix pipeline for log analysis.',
      'Audit dangerous permissions: world-writable files (`-perm -0002`) and SUID binaries (`-perm -4000`).',
    ],
    code: `#!/usr/bin/env bash
set -euo pipefail

echo "=== Users with UID 0 (root-equivalent) ==="
awk -F: '($3 == 0) {print $1}' /etc/passwd

echo "=== Top 5 Failed SSH Login IPs ==="
grep "Failed password" /var/log/auth.log 2>/dev/null \\
  | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -n 5

echo "=== World-writable files in /etc ==="
find /etc -type f -perm -0002 2>/dev/null || true

echo "=== Listening TCP/UDP ports ==="
ss -tulnp`,
    codeLabel: 'Bash',
    interviewTip:
      'Mentioning `set -euo pipefail` and quoting `"$var"` shows you write production-safe Bash scripts, not fragile one-liners.',
    visual: {
      title: 'Unix Security Pipeline',
      flow: [
        { label: 'grep', sub: 'Filter failed logins', tone: 'muted' },
        { label: 'awk', sub: 'Extract IP column', tone: 'accent' },
        { label: 'sort | uniq -c', sub: 'Count occurrences', tone: 'warn' },
        { label: 'sort -nr | head', sub: 'Top offenders', tone: 'ok' },
      ],
      caption: 'Chaining small Unix tools creates instant triage reports on any Linux server.',
    },
    analogy:
      'Unix pipes are like an assembly line: each tool does one job cleanly (filter, extract, count, rank) and hands the result to the next.',
    oneLiners: [
      {
        q: 'What does `set -euo pipefail` do?',
        a: '`-e` exits on error, `-u` errors on unset variables, and `-o pipefail` catches failures inside piped commands.',
      },
      {
        q: 'What is a SUID binary risk?',
        a: 'A file with the SUID bit runs with the file owner’s privileges (often `root`); if misconfigured, attackers can use it for privilege escalation.',
      },
    ],
  },
  {
    id: 11,
    category: '3. Scripting & Automation',
    level: 'Intermediate',
    title: 'PowerShell for Windows Security Audits',
    summary:
      'PowerShell gives deep visibility into Windows environments via structured objects—making it ideal for auditing Event Logs, local admins, firewall rules, and Defender status.',
    keyPoints: [
      'Key Security Event IDs: **4624** (Logon success), **4625** (Failed logon), **4672** (Special/admin privileges assigned), **4720** (User account created).',
      'Always follow **Execution Policy** guidelines (`RemoteSigned` / signed scripts) rather than permanently setting `Bypass`.',
      'Use `Get-LocalGroupMember -Group "Administrators"` to spot unauthorized admin accounts.',
      'Export reports cleanly with `Export-Csv -NoTypeInformation` for documentation and audits.',
    ],
    code: `# 1. Recent Failed Logons (Event ID 4625)
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 10 |
  Select-Object TimeCreated, Id, Message

# 2. Check Local Administrators Group
Get-LocalGroupMember -Group "Administrators" | Select-Object Name, ObjectClass

# 3. Verify Windows Firewall Profiles are Enabled
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction

# 4. Check Microsoft Defender Real-Time Protection
Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled`,
    codeLabel: 'PowerShell',
    interviewTip:
      'Memorize **4624** (success), **4625** (failed logon), and **4720** (new user created). Interviewers love hearing those exact Windows Event IDs.',
    visual: {
      title: 'Windows Audit Checks',
      flow: [
        { label: 'Event Logs', sub: 'ID 4625 / 4720', tone: 'warn' },
        { label: 'Local Admins', sub: 'Least privilege audit', tone: 'accent' },
        { label: 'Firewall Profiles', sub: 'Domain / Private / Public', tone: 'ok' },
        { label: 'Defender Status', sub: 'Real-time protection', tone: 'ok' },
      ],
      caption: 'PowerShell returns typed objects so you can filter, inspect, and export audit evidence reliably.',
    },
    analogy:
      'Bash passes around plain text lines; PowerShell passes around spreadsheets (objects) with named columns ready to filter and export.',
    oneLiners: [
      {
        q: 'Windows Event ID for failed login?',
        a: 'Event ID `4625` (and `4624` is successful logon; `4720` is user account created).',
      },
      {
        q: 'Does PowerShell Execution Policy act as a security boundary?',
        a: 'No—it prevents accidental execution of untrusted scripts, but should be paired with AppLocker/WDAC and Constrained Language Mode.',
      },
    ],
  },

  // ─── Module 4: Git & Secure Code Reviews ───
  {
    id: 12,
    category: '4. Git & Secure Reviews',
    level: 'Beginner',
    title: 'Git Fundamentals & Secure Branching Workflow',
    summary:
      'Git tracks *who* changed *what*, *when*, and *why*—making it both a collaboration tool and a critical **integrity and audit trail** for secure development.',
    keyPoints: [
      'Core workflow: `git status` -> `git diff` -> `git add` -> `git commit` -> `git push` -> **Pull Request (PR) review**.',
      '**Branch Protection** on `main`: Require PR reviews, passing CI security checks, and disable force-pushes.',
      '**Signed Commits** (`git commit -S` with GPG/SSH): Cryptographically prove commit authorship.',
      'Always inspect `git diff --staged` before committing so debug files, logs, or keys never slip in.',
    ],
    code: `# Safe daily Git security workflow
git checkout -b fix/validate-upload-path
git status
git diff --staged            # Inspect EVERY changed line before commit

# Sign commit with GPG/SSH key (integrity + non-repudiation)
git commit -S -m "fix(auth): enforce ownership check on invoice endpoint"
git push -u origin fix/validate-upload-path

# Audit recent changes on a sensitive file
git log -p -n 3 -- config/security.yaml`,
    codeLabel: 'Git CLI',
    interviewTip:
      'Tie Git directly to the **Integrity** and **Accountability** security principles: signed commits + protected `main` + required code reviews.',
    visual: {
      title: 'Secure Pull Request Pipeline',
      flow: [
        { label: 'Feature Branch', sub: 'Isolated changes', tone: 'muted' },
        { label: 'Pre-commit + CI', sub: 'Secrets & SAST scan', tone: 'accent' },
        { label: 'Peer Review', sub: 'Security checklist', tone: 'warn' },
        { label: 'Protected main', sub: 'Signed & audited', tone: 'ok' },
      ],
      caption: 'No single developer can push unreviewed or unverified code directly to production.',
    },
    analogy:
      'Git branch protection is like a bank’s two-key vault rule: you draft the change on your branch, CI checks for hazards, and a reviewer turns the second key before merging to `main`.',
    oneLiners: [
      {
        q: 'Why disallow `git push --force` on main?',
        a: 'It overwrites commit history, destroying the audit trail and potentially erasing security fixes or peer-reviewed commits.',
      },
      {
        q: 'What does a signed Git commit guarantee?',
        a: 'Authenticity and integrity—proving the commit really came from the owner of the signing key and wasn’t altered.',
      },
    ],
  },
  {
    id: 13,
    category: '4. Git & Secure Reviews',
    level: 'Advanced',
    title: 'Preventing & Remediating Secret Leaks in Git',
    summary:
      'A `.gitignore` prevents accidental untracked files, **pre-commit hooks** (`gitleaks`, `trufflehog`) block secrets *before* they enter Git history, and fast rotation limits damage when leaks occur.',
    keyPoints: [
      'Always add `.env`, `*.pem`, `*.key`, `credentials.json`, and `*.pfx` to `.gitignore`.',
      'Shift left: Run `gitleaks` in both local **pre-commit** and **CI/CD** pipelines.',
      'Deleting a secret in a *new* commit leaves it exposed in **older commits** (`git log -p`).',
      'Full remediation: **1) Revoke/rotate key** -> 2) Rewrite history with `git filter-repo` -> 3) Force-push & notify team to re-clone.',
    ],
    code: `# .gitignore essentials
.env
*.pem
*.key
*.pfx
secrets.json

# Scan repo history for leaked secrets with gitleaks
gitleaks detect --source . --verbose

# Run on staged changes before commit
gitleaks protect --staged --verbose

# After rotating a leaked secret, check which commit introduced it
git log -S "AWS_SECRET_ACCESS_KEY" -p`,
    codeLabel: 'Git / gitleaks',
    interviewTip:
      'If asked "You removed a leaked API key with a second commit. Is it safe now?", say NO—it still lives in Git history AND must be rotated immediately.',
    visual: {
      title: 'Secret Leak Response',
      flow: [
        { label: '1. Revoke/Rotate', sub: 'Kill old key NOW', tone: 'warn' },
        { label: '2. Audit Logs', sub: 'Check unauthorized use', tone: 'accent' },
        { label: '3. Rewrite History', sub: 'git filter-repo', tone: 'muted' },
        { label: '4. Prevent Repeat', sub: 'gitleaks pre-commit', tone: 'ok' },
      ],
      caption: 'Rotation is always step #1 because automated bots scrape public repos in seconds.',
    },
    analogy:
      'Erasing a secret in a new commit is like crossing out a password on page 10 while leaving page 1 completely readable in the binder.',
    oneLiners: [
      {
        q: 'What is `git filter-repo` used for?',
        a: 'Safely rewriting Git history to permanently purge leaked secrets or large sensitive files from all past commits.',
      },
      {
        q: 'Does `.gitignore` remove an already-committed file?',
        a: 'No. `.gitignore` only ignores *untracked* files; you must run `git rm --cached <file>` to untrack it.',
      },
    ],
  },

  // ─── Module 5: Windows & Linux Hardening ───
  {
    id: 14,
    category: '5. OS Hardening',
    level: 'Intermediate',
    title: 'Linux Security Controls: Permissions, sudo, SSH & UFW',
    summary:
      'Linux hardening focuses on strict file permissions, minimal `sudo` rights, hardened SSH (keys only, no root login), and enabling a host firewall (`ufw`/`nftables`).',
    keyPoints: [
      'Permissions (`r=4, w=2, x=1`): User / Group / Others. Example: `600` (`rw-------`) for SSH private keys, `644` for public config, `750` for app dirs.',
      '**Never use `chmod 777`**: It lets every local user read, modify, and execute the file.',
      '**SSH Hardening** (`/etc/ssh/sshd_config`): `PermitRootLogin no`, `PasswordAuthentication no`, use Ed25519 keys.',
      '**Firewall**: `ufw default deny incoming`, allow only required ports (e.g., `443/tcp`, `22/tcp` from trusted IPs).',
    ],
    code: `# 1. Secure SSH key permissions
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519

# 2. Hardened /etc/ssh/sshd_config settings
PermitRootLogin no
PasswordAuthentication no
AllowUsers deploy_user

# 3. Enable UFW firewall (default deny inbound)
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 10.0.0.0/8 to any port 22 proto tcp
sudo ufw allow 443/tcp
sudo ufw enable`,
    codeLabel: 'Linux Bash',
    interviewTip:
      'Be able to convert numeric permissions mentally (`755` = `rwxr-xr-x`, `640` = `rw-r-----`, `600` = `rw-------`).',
    visual: {
      title: 'Linux Host Hardening Stack',
      flow: [
        { label: 'File ACLs', sub: '600 keys · No 777', tone: 'muted' },
        { label: 'sudoers', sub: 'Scoped least privilege', tone: 'accent' },
        { label: 'SSH Config', sub: 'Keys only · No root', tone: 'warn' },
        { label: 'UFW / nftables', sub: 'Default deny inbound', tone: 'ok' },
      ],
      caption: 'Minimize the attack surface by disabling unused services and enforcing strict access rights.',
    },
    analogy:
      'Using `chmod 777` is like unlocking every desk, filing cabinet, and server room in an office just to fix one stuck printer.',
    oneLiners: [
      {
        q: 'What does `chmod 600` mean?',
        a: 'Owner has Read + Write (`rw-`), while Group and Others have zero permissions (`---`). Required for SSH private keys.',
      },
      {
        q: 'Why disable direct `root` SSH login?',
        a: 'Forces admins to log in as named users (accountability!) and elevate via `sudo`, making brute-force attacks against `root` useless.',
      },
    ],
  },
  {
    id: 15,
    category: '5. OS Hardening',
    level: 'Intermediate',
    title: 'Windows Security Controls: ACLs, UAC, Defender & GPO',
    summary:
      'Windows hardening enforces **NTFS permissions**, keeps **UAC** and **Windows Defender** active, applies **Group Policy (GPO)** baselines, and locks down remote administration.',
    keyPoints: [
      '**NTFS ACLs**: Use explicit least-privilege groups rather than granting `Everyone: Full Control`. Watch out for inherited permissions.',
      '**UAC (User Account Control)**: Keeps admin users running with a standard token until explicit elevation is required.',
      '**Group Policy (GPO)**: Centrally enforces password length, account lockout, audit logging, screen lock timeouts, and USB restrictions.',
      '**Windows Defender + Firewall**: Keep real-time protection, tamper protection, and all 3 firewall profiles (Domain/Private/Public) enabled.',
    ],
    code: `# Inspect NTFS permissions on a sensitive folder
icacls "C:\\App\\Config"

# Remove broad Users write access (example)
icacls "C:\\App\\Config" /grant "Administrators:(OI)(CI)F" /remove "Everyone"

# Enable Windows Firewall across all profiles
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True

# Check installed security updates (hotfixes)
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5`,
    codeLabel: 'PowerShell',
    interviewTip:
      'Mention **Group Policy (GPO)** for domain-joined machines and **BitLocker** for full-disk encryption on laptops.',
    visual: {
      title: 'Windows Endpoint Controls',
      flow: [
        { label: 'NTFS ACLs', sub: 'No Everyone Full', tone: 'muted' },
        { label: 'UAC + PoLP', sub: 'Standard daily user', tone: 'accent' },
        { label: 'GPO Baseline', sub: 'Lockout & audit rules', tone: 'warn' },
        { label: 'BitLocker + EDR', sub: 'Disk & threat defense', tone: 'ok' },
      ],
      caption: 'Consistent Windows baselines eliminate drift across hundreds of endpoints.',
    },
    analogy:
      'GPO is like a building rulebook pushed automatically to every office floor so every door locks and every alarm logs the same way.',
    oneLiners: [
      {
        q: 'Purpose of BitLocker?',
        a: 'Full-disk encryption protecting data at rest if a laptop or hard drive is physically stolen.',
      },
      {
        q: 'Share vs NTFS permissions?',
        a: 'When both apply over a network, the **most restrictive** effective permission wins.',
      },
    ],
  },
  {
    id: 16,
    category: '5. OS Hardening',
    level: 'Advanced',
    title: 'Patch Management, CIS Benchmarks & App Hardening',
    summary:
      'Hardening is not a one-time setup. **CIS Benchmarks** give step-by-step secure baselines for OS/cloud/Docker, while **Patch Management** closes newly discovered CVEs systematically.',
    keyPoints: [
      '**CIS Benchmarks**: Industry-standard hardening guides (Level 1 = essential low-impact; Level 2 = high-security strict).',
      '**Patch Lifecycle**: Discover -> Prioritize (CVSS + exploitability) -> Test in staging -> Deploy -> Verify.',
      '**Attack Surface Reduction**: Uninstall unused packages, disable obsolete protocols (Telnet, FTP, SMBv1, TLS 1.0/1.1), run apps as non-root.',
      '**Security Headers** (web): `Strict-Transport-Security` (HSTS), `X-Content-Type-Options: nosniff`, `Content-Security-Policy` (CSP), `X-Frame-Options: DENY`.',
    ],
    code: `# Example Nginx Security Headers
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Content-Security-Policy "default-src 'self'" always;
server_tokens off;  # Hide Nginx version from banners`,
    codeLabel: 'Nginx Config',
    interviewTip:
      'Never say "Install patches blindly on production immediately." Mention **prioritizing by risk, testing in staging, keeping a rollback plan, and verifying after rollout**.',
    visual: {
      title: 'Patch Management Cycle',
      flow: [
        { label: 'Scan / CVE', sub: 'Asset inventory', tone: 'muted' },
        { label: 'Prioritize', sub: 'CVSS + exposure', tone: 'warn' },
        { label: 'Test Staging', sub: 'Prevent outages', tone: 'accent' },
        { label: 'Deploy & Verify', sub: 'Rescan confirms fix', tone: 'ok' },
      ],
      caption: 'Always verify with a rescan after patching to prove the vulnerability is closed.',
    },
    analogy:
      'Hardening with CIS Benchmarks is like following a pilot’s pre-flight checklist instead of trusting memory.',
    oneLiners: [
      {
        q: 'What is CVSS?',
        a: 'Common Vulnerability Scoring System (0.0–10.0) measuring vulnerability severity; combine it with asset criticality and active exploitation (EPSS/KEV) to prioritize.',
      },
      {
        q: 'Why run web apps / containers as non-root?',
        a: 'If the app is compromised, the attacker lands with limited permissions instead of full system control.',
      },
    ],
  },

  // ─── Module 6: Documentation, IR & Security+ ───
  {
    id: 17,
    category: '6. Docs, IR & Security+',
    level: 'Beginner',
    title: 'Technical Security Documentation & Code Review Checklist',
    summary:
      'Clear documentation ensures every security change is reproducible, auditable, and easy for teammates to maintain. Good **code reviews** catch flaws *before* code merges.',
    keyPoints: [
      'A strong **Security Change Doc** records: *What changed, Why (risk/ticket ID), Affected systems, Rollback steps, Verification proof*.',
      'Keep docs version-controlled alongside code in Git (Markdown) so docs never drift out of date.',
      '**Code Review Checklist**: Input validation? AuthN/AuthZ checked? Parameterized queries? No secrets? Safe errors? Proper logging?',
      'Write **runbooks** clear enough that a new teammate can execute them calmly at 3 AM.',
    ],
    code: `## Security Change Log — CHG-1042
- **Date / Author:** 2026-12-30 · @engineer
- **Reason / Risk:** Close IDOR on GET /api/invoices/:id (High)
- **Changes Made:**
  - Added server-side owner_id check returning 403 Forbidden
  - Added unit tests for cross-user access denial
- **Verification:** \`pytest tests/test_invoice_auth.py\` (PASS)
- **Rollback Plan:** Revert PR #218 via \`git revert <sha>\``,
    codeLabel: 'Markdown',
    interviewTip:
      'Since this JD explicitly highlights technical documentation and code reviews, bring up how you document *risk, verification evidence, and rollback steps*.',
    visual: {
      title: 'Audit-Ready Documentation',
      flow: [
        { label: 'Why (Risk)', sub: 'CVE / Ticket ID', tone: 'warn' },
        { label: 'What Changed', sub: 'PR / Config diff', tone: 'accent' },
        { label: 'Verification', sub: 'Test / Scan proof', tone: 'ok' },
        { label: 'Rollback Plan', sub: 'Safe recovery steps', tone: 'muted' },
      ],
      caption: 'If it isn’t documented and verified, auditors treat it as not done.',
    },
    analogy:
      'Documentation is like a pilot’s maintenance logbook—the next engineer immediately knows what was fixed, how it was tested, and how to undo it safely.',
    oneLiners: [
      {
        q: 'Why include a rollback plan in security changes?',
        a: 'If a hardening rule or patch breaks production traffic, the team can recover quickly without improvising under stress.',
      },
      {
        q: 'Top 3 things to look for in a security code review?',
        a: '1) Missing AuthZ/ownership checks, 2) Injection risks (SQL/XSS/command), 3) Hardcoded secrets or unsafe error/log output.',
      },
    ],
  },
  {
    id: 18,
    category: '6. Docs, IR & Security+',
    level: 'Intermediate',
    title: 'Incident Response Lifecycle & SIEM / Logging Basics',
    summary:
      'Even well-hardened systems face incidents. Following the **NIST Incident Response Lifecycle** keeps response fast, calm, and preserves evidence.',
    keyPoints: [
      '6 NIST Phases: **1) Preparation** -> **2) Detection & Analysis** -> **3) Containment** -> **4) Eradication** -> **5) Recovery** -> **6) Lessons Learned**.',
      '**Containment first**: Isolate the affected host from the network *without wiping it* so forensic evidence stays intact.',
      '**SIEM** (Splunk, Microsoft Sentinel, ELK): Aggregates logs from servers, firewalls, and apps to correlate alerts.',
      '**Order of Volatility**: Collect RAM / active connections before disk images because volatile data disappears on reboot.',
    ],
    code: `# Quick Incident Triage Checklist (Linux)
date -u                         # Record exact UTC timestamp
who -a                          # Active logged-in users
ps auxf                         # Suspicious running processes
ss -tulnp                       # Active network connections
last -n 20                      # Recent login history
# Save outputs to read-only evidence folder with SHA-256 hash!`,
    codeLabel: 'Bash',
    interviewTip:
      'Never say "I would immediately wipe/reboot the hacked server." Always say **isolate/contain first, preserve logs/evidence, notify lead/IR team**.',
    visual: {
      title: 'NIST Incident Response Phases',
      flow: [
        { label: '1. Prep & Detect', sub: 'SIEM · Playbooks', tone: 'muted' },
        { label: '2. Contain', sub: 'Isolate host (no wipe)', tone: 'warn' },
        { label: '3. Eradicate', sub: 'Remove root cause', tone: 'accent' },
        { label: '4. Recover & Learn', sub: 'Restore + Post-mortem', tone: 'ok' },
      ],
      caption: 'Lessons Learned turns every incident into stronger preventive controls.',
    },
    analogy:
      'Like a hospital ER: stabilize the patient (Containment) before curing the infection (Eradication), then rehabilitate (Recovery) and review what happened (Lessons Learned).',
    oneLiners: [
      {
        q: 'Why not reboot a compromised machine immediately?',
        a: 'Rebooting destroys volatile forensic evidence in RAM (running malware, active network sockets, encryption keys).',
      },
      {
        q: 'What does a SIEM do?',
        a: 'Collects, normalizes, and correlates logs from across the organization to detect threats and support incident investigations.',
      },
    ],
  },
  {
    id: 19,
    category: '6. Docs, IR & Security+',
    level: 'Advanced',
    title: 'CompTIA Security+ High-Yield Concepts (Zero Trust & PKI)',
    summary:
      'Even if optional, **CompTIA Security+ (SY0-701)** terminology shows up constantly in IT Security interviews. Focus on Zero Trust, PKI, social engineering, and common attack types.',
    keyPoints: [
      '**Zero Trust**: "Never trust, always verify" — verify every user, device, and request continuously, even *inside* the corporate network.',
      '**PKI (Public Key Infrastructure)**: Certificate Authorities (CA) sign X.509 certificates to bind a domain/identity to a public key. Revoked certs are listed in CRL / OCSP.',
      '**Common Attacks**: Phishing/Spear-phishing, Ransomware, Man-in-the-Middle (MitM), DDoS, CSRF, SSRF, Supply-Chain attacks.',
      '**Security+ Domains**: General Concepts, Threats/Vulnerabilities/Mitigations, Architecture, Operations, Governance/Risk/Compliance (GRC).',
    ],
    code: `# Inspect a site's TLS certificate expiration & issuer
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \\
  | openssl x509 -noout -issuer -subject -dates

# Quick attack -> primary defense cheat sheet:
# Phishing    -> MFA + user training + DMARC/SPF/DKIM
# Ransomware  -> Offline 3-2-1 backups + EDR + patching
# MitM        -> TLS 1.3 + HSTS + cert validation
# DDoS        -> CDN / WAF / rate limiting`,
    codeLabel: 'OpenSSL / Notes',
    interviewTip:
      'When answering attack-defense questions, naming **MFA + phishing-resistant auth (FIDO2)**, **offline backups**, and **Zero Trust segmentation** hits Security+ gold.',
    visual: {
      title: 'Zero Trust Request Check',
      flow: [
        { label: 'User Identity', sub: 'SSO + MFA', tone: 'accent' },
        { label: 'Device Posture', sub: 'Patched · EDR OK', tone: 'ok' },
        { label: 'Policy Engine', sub: 'Least privilege rule', tone: 'warn' },
        { label: 'Micro-segment', sub: 'Allow ONLY that app', tone: 'ok' },
      ],
      caption: 'Zero Trust replaces the old "castle-and-moat" assumption that inside the office = trusted.',
    },
    analogy:
      'Old perimeter security checked your ID once at the building gate. Zero Trust checks your badge, laptop health, and permission every time you open a different room door.',
    oneLiners: [
      {
        q: 'Symmetric vs Asymmetric vs Hybrid encryption?',
        a: 'Symmetric is fast (same key, AES); Asymmetric solves key sharing (public/private, RSA/ECC); Hybrid (TLS) uses both together.',
      },
      {
        q: 'Best defense against Ransomware?',
        a: 'Immutable/offline 3-2-1 backups (tested restores), timely patching, least privilege, network segmentation, and EDR.',
      },
    ],
  },
  {
    id: 20,
    category: '6. Docs, IR & Security+',
    level: 'Advanced',
    title: 'IT Security Engineer Mock Interview Q&A',
    summary:
      'Rapid-fire scenarios and behavioral questions tailored directly to the **Engineer – IT Security** role: supervised secure coding, scripting, Git, OS hardening, and documentation.',
    keyPoints: [
      '**Q: You spot a hardcoded DB password while updating a script. What do you do?** -> Tell lead, rotate the password, move to env/secret manager, scan Git history, document the change.',
      '**Q: How do you handle a code review finding you disagree with?** -> Stay collaborative, ask clarifying questions, reference security standards (OWASP/CIS), agree on the lowest-risk fix.',
      '**Q: Client asks for a fast new feature that skips input validation. What do you do?** -> Explain the concrete risk (SQLi/XSS), offer a safe quick implementation (allow-list + parameterized query), escalate if forced to waive.',
      '**Q: How do you prove a security fix worked?** -> Automated unit/integration tests, before/after scan results, and documented peer-reviewed PR.',
    ],
    code: `# STAR Framework for IT Security Behavioral Answers
S (Situation): "Legacy Python script parsed user filenames directly."
T (Task):      "Update it under supervision to meet secure coding standards."
A (Action):    "Replaced shell=True with arg list, added path allow-list,
                wrote unit tests, documented change in PR & runbook."
R (Result):    "Passed security code review & closed command injection risk."`,
    codeLabel: 'STAR Template',
    interviewTip:
      'Emphasize **humility, attention to detail, following standards, and asking for review early**. Junior/supervised IT Security roles value safe judgment far more than knowing every exploit tool.',
    visual: {
      title: 'Role Success Pillars',
      flow: [
        { label: 'Secure Code', sub: 'Validate · Least priv', tone: 'accent' },
        { label: 'Automation', sub: 'Python · Bash · PS', tone: 'ok' },
        { label: 'OS & Git', sub: 'Hardening · PR audit', tone: 'warn' },
        { label: 'Documentation', sub: 'Clear · Verified', tone: 'muted' },
      ],
      caption: 'Combine solid fundamentals with clear communication and disciplined verification.',
    },
    analogy:
      'A great junior IT Security engineer acts like a careful co-pilot: follows the checklist, verifies every gauge, flags anomalies early, and logs every adjustment cleanly.',
    oneLiners: [
      {
        q: 'Why do you want this IT Security Engineer role?',
        a: 'I enjoy combining coding, scripting (Python/Bash/PowerShell), and OS fundamentals with disciplined standards and documentation to keep systems safely maintainable.',
      },
      {
        q: 'How do you keep learning IT security?',
        a: 'Hands-on labs (TryHackMe/OverTheWire), reading OWASP Top 10 & CIS Guides, practicing secure coding reviews, and studying CompTIA Security+ fundamentals.',
      },
    ],
  },

  // ─── Module 7: 2-Round Technical Interview Q&A ───
  {
    id: 21,
    category: '7. 2-Round Interview Q&A',
    level: 'Beginner',
    title: 'Technical Round 1: 30 Basic Interview Q&A',
    summary:
      'Complete **30 Basic** expected interview questions with crisp, ready-to-speak answers covering **IT security fundamentals, cryptography, networking, Linux/Windows controls, Git, secure coding basics, and scripting**. Click any question to practice first, then reveal the answer.',
    keyPoints: [
      'Round 1 format: **30–45 min** screening covering core definitions, comparisons, ports, permissions, Git, and basic scripting.',
      'Answer pattern: **1-sentence definition → 1 real example → security goal it protects**.',
      'Keep answers under **45 seconds** unless the interviewer asks a follow-up.',
    ],
    code: `# Round 1 Quick Command Cheat Sheet
# Linux:
ls -la                 # Check file permissions
chmod 600 ~/.ssh/key   # Lock down private key
ss -tulnp              # Open listening ports
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head

# Windows (PowerShell):
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 10
Get-LocalGroupMember -Group "Administrators"
Get-NetFirewallProfile | Select Name, Enabled, DefaultInboundAction

# Git:
git status && git diff --staged
git commit -S -m "fix: validate input path"`,
    codeLabel: 'Round 1 Cheat Sheet',
    interviewTip:
      'In Round 1, interviewers test **clarity and fundamentals**. Memorize the exact pairs: **Hashing vs Encryption**, **AuthN vs AuthZ**, **401 vs 403**, **chmod 600 vs 777**, and **Event IDs 4624/4625/4720**.',
    visual: {
      title: 'Round 1 — 30 Basic Topics',
      flow: [
        { label: 'CIA & AAA', sub: 'Core security concepts', tone: 'accent' },
        { label: 'Crypto & Net', sub: 'TLS · Ports · Firewall', tone: 'muted' },
        { label: 'Linux & Win', sub: 'ACLs · Event IDs', tone: 'warn' },
        { label: 'Git & Scripts', sub: 'Python · Bash · PS', tone: 'ok' },
      ],
      caption: 'Master all 30 Basic questions before jumping into the 20 Advanced scenarios in Round 2.',
    },
    analogy:
      'Round 1 is like a driving theory & parking check—prove you know the rules, controls, and safety basics before heading onto the highway in Round 2.',
    oneLiners: [
      {
        q: 'How long should a Round 1 answer be?',
        a: '30–45 seconds: state the direct answer first, give one concrete example, and pause for follow-ups.',
      },
      {
        q: 'What makes candidates stand out in Round 1?',
        a: 'Accurate distinctions (Hashing vs Encryption, AuthN vs AuthZ, 401 vs 403) plus practical CLI commands.',
      },
    ],
    interviewQA: [
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is the CIA Triad? Give one real-world control for each pillar.',
        a: '**Confidentiality** prevents unauthorized viewing (AES-256 encryption, TLS, MFA). **Integrity** prevents unauthorized modification (SHA-256 hashes, digital signatures, signed Git commits). **Availability** keeps systems usable when needed (backups, redundancy, rate limiting, DDoS protection).',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is the difference between Authentication and Authorization? Which HTTP status codes map to them?',
        a: '**Authentication (AuthN)** verifies *who* you are (password + MFA) — failure returns `401 Unauthorized`. **Authorization (AuthZ)** checks *what* you can do (RBAC / ownership check) — failure returns `403 Forbidden`.',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'Explain the AAA framework in IT security.',
        a: '**Authentication** (verify identity), **Authorization** (enforce permissions), and **Accounting** (log actions for auditing, compliance, and incident investigation).',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'Explain the Principle of Least Privilege (PoLP) and why it matters.',
        a: 'Every user, script, and service gets only the **minimum permissions needed** to do its job. If compromised, PoLP limits the blast radius so attackers cannot freely access sensitive data or admin tools.',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is the difference between Threat, Vulnerability, and Risk?',
        a: 'A **Vulnerability** is a weakness (unpatched SSH, hardcoded key). A **Threat** is anything that could exploit it (attacker, malware, human error). **Risk** is `Threat × Vulnerability × Impact`.',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is Defense in Depth?',
        a: 'Layering multiple independent security controls (firewall, segmentation, MFA, input validation, encryption, logging/EDR) so that if one control fails, others still stop or detect the attack.',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What are Preventive, Detective, and Corrective security controls?',
        a: '**Preventive** stops attacks before they happen (firewall, MFA, RBAC). **Detective** spots suspicious activity (IDS, SIEM alerts, audit logs). **Corrective** restores systems after an issue (patching, backups, incident recovery).',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is MFA (Multi-Factor Authentication)? Name the 3 factor types.',
        a: 'MFA requires 2+ independent factors to log in: **Something you know** (password/PIN), **Something you have** (phone TOTP app, hardware FIDO2 key), and **Something you are** (fingerprint/face biometric).',
      },
      {
        level: 'Basic',
        tag: 'Fundamentals',
        q: 'What is a Zero-Day vulnerability?',
        a: 'A security flaw unknown to the software vendor with no official patch available yet. Until patched, it is mitigated with WAF rules, network segmentation, least privilege, and close monitoring.',
      },
      {
        level: 'Basic',
        tag: 'Crypto',
        q: 'Encoding vs Hashing vs Encryption — can you decrypt a SHA-256 hash?',
        a: '**Encoding** (Base64) is reversible format conversion with *zero security*. **Hashing** (SHA-256) is **one-way** for integrity — you **cannot** decrypt a hash. **Encryption** (AES, RSA) is two-way with a key for confidentiality.',
      },
      {
        level: 'Basic',
        tag: 'Crypto',
        q: 'Symmetric vs Asymmetric encryption? Which one does HTTPS/TLS use?',
        a: '**Symmetric** (AES-256) uses one shared key and is very fast. **Asymmetric** (RSA/ECC) uses a public/private key pair to solve key exchange. **HTTPS/TLS uses both (hybrid)**: asymmetric for handshake/cert verification, then fast symmetric AES-GCM for data.',
      },
      {
        level: 'Basic',
        tag: 'Crypto',
        q: 'What is salting a password hash and why is it needed?',
        a: 'A **salt** is a unique random value added to each password before hashing. It ensures two users with the same password get completely different hashes, defeating rainbow-table lookups.',
      },
      {
        level: 'Basic',
        tag: 'Crypto',
        q: 'What is the difference between HTTP and HTTPS?',
        a: '`HTTP` (port `80`) sends data in plaintext that can be sniffed or altered. `HTTPS` (port `443`) wraps HTTP in **TLS**, providing encryption, integrity, and server identity verification via certificates.',
      },
      {
        level: 'Basic',
        tag: 'Networking',
        q: 'Name the common ports you check during a server security audit.',
        a: '`22` (SSH), `53` (DNS), `80` (HTTP), `443` (HTTPS), `445` (SMB), `3306` (MySQL), `3389` (RDP), and `5432` (PostgreSQL). Admin and DB ports should never be exposed to `0.0.0.0/0` — restrict them behind a VPN or private subnet.',
      },
      {
        level: 'Basic',
        tag: 'Networking',
        q: 'What is the purpose of a Firewall and a VPN?',
        a: 'A **Firewall** filters network traffic by IP, port, protocol, and state (default-deny inbound). A **VPN** builds an encrypted tunnel over an untrusted network so remote admins can reach internal servers safely.',
      },
      {
        level: 'Basic',
        tag: 'Networking',
        q: 'What is a DMZ in network security?',
        a: 'A **Demilitarized Zone** is an isolated subnet between the public internet and the internal private network. Public web servers live in the DMZ so that if compromised, attackers cannot directly reach internal databases.',
      },
      {
        level: 'Basic',
        tag: 'Networking',
        q: 'What is Phishing vs Spear-Phishing?',
        a: '**Phishing** sends broad fraudulent emails to many users to steal credentials or drop malware. **Spear-phishing** is targeted at a specific person or company using personalized details.',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'What is SQL Injection (SQLi) and the #1 fix?',
        a: 'SQLi happens when untrusted user input is concatenated directly into a SQL query (e.g., `\' OR 1=1 --`). The #1 fix is **parameterized queries / prepared statements**, which strictly separate SQL code from user data.',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'What is Cross-Site Scripting (XSS) and how do you prevent it?',
        a: 'XSS injects malicious JavaScript into a web page viewed by other users. Prevent it with **output encoding/escaping**, avoiding `innerHTML` / `dangerouslySetInnerHTML`, using a **CSP header**, and setting `HttpOnly` on cookies.',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'What is IDOR (Broken Access Control)?',
        a: 'Insecure Direct Object Reference occurs when a logged-in user can access another user’s record simply by changing an ID in the URL (e.g., `/orders/101` → `/orders/102`). Prevent it with **server-side ownership checks** on every request.',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'What is Allow-list vs Block-list input validation?',
        a: '**Allow-listing** accepts only known-good formats/values (much safer). **Block-listing** tries to ban known-bad strings like `SELECT` or `<script>`, which attackers easily bypass with encoding or alternate syntax.',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'What do the `HttpOnly`, `Secure`, and `SameSite` cookie flags do?',
        a: '`HttpOnly` blocks JavaScript from reading the cookie (stops XSS theft). `Secure` sends the cookie only over HTTPS. `SameSite` (`Lax`/`Strict`) prevents the browser from sending the cookie on cross-site requests (mitigates CSRF).',
      },
      {
        level: 'Basic',
        tag: 'Secure Coding',
        q: 'Why should secrets (API keys, DB passwords) never be hardcoded in code?',
        a: 'Hardcoded secrets leak into Git history, backups, and anyone with repo access. Always load them from **environment variables** or a **secret manager** (Vault, AWS Secrets Manager, Azure Key Vault).',
      },
      {
        level: 'Basic',
        tag: 'Linux',
        q: 'What do `chmod 600`, `chmod 755`, and `chmod 777` mean? Why is `777` dangerous?',
        a: 'Bits are `r=4, w=2, x=1` for Owner/Group/Others. `600` = `rw-------` (owner only, for SSH private keys). `755` = `rwxr-xr-x`. `777` gives **every local user** read, write, and execute rights, risking tampering or escalation.',
      },
      {
        level: 'Basic',
        tag: 'Linux',
        q: 'Why should you disable direct `root` login over SSH?',
        a: 'Disabling `root` SSH login (`PermitRootLogin no`) forces admins to sign in with named accounts (**accountability**) and elevate with `sudo`, making brute-force attacks against `root` ineffective.',
      },
      {
        level: 'Basic',
        tag: 'Windows',
        q: 'Which Windows Security Event IDs monitor logins and new accounts?',
        a: '`4624` = Successful logon, `4625` = Failed logon (brute-force signal), `4672` = Special/admin privileges assigned, and `4720` = New user account created.',
      },
      {
        level: 'Basic',
        tag: 'Windows',
        q: 'What are UAC and BitLocker in Windows?',
        a: '**UAC (User Account Control)** keeps admins running with standard tokens until explicit elevation is needed. **BitLocker** provides full-disk encryption protecting data at rest if a device is stolen.',
      },
      {
        level: 'Basic',
        tag: 'Git',
        q: 'How does Git support security and compliance in a team?',
        a: 'Git records *who changed what, when, and why* (**integrity & audit trail**). Protected `main` branches, mandatory PR reviews, CI scans, and signed commits (`git commit -S`) prevent unreviewed code from shipping.',
      },
      {
        level: 'Basic',
        tag: 'Git',
        q: 'What is the purpose of `.gitignore`? Does it remove already-committed files?',
        a: '`.gitignore` stops *untracked* files (like `.env`, `*.pem`, `*.key`) from being staged accidentally. It does **not** remove files already committed — you must use `git rm --cached <file>` and rotate any leaked secrets.',
      },
      {
        level: 'Basic',
        tag: 'Documentation',
        q: 'What should NEVER appear in application logs?',
        a: 'Passwords, API keys, session tokens, JWTs, private keys, credit card numbers, and sensitive personal data (PII). Log only safe metadata (timestamp, user ID, action, status, reference ID).',
      },
    ],
  },
  {
    id: 22,
    category: '7. 2-Round Interview Q&A',
    level: 'Advanced',
    title: 'Technical Round 2: 20 Advanced Interview Q&A',
    summary:
      'Complete **20 Advanced** deep-dive & scenario interview questions with structured answers covering **incident response, secret leaks, secure coding fixes, Python/Bash/PowerShell audits, OS hardening, CIS benchmarks, Zero Trust, PKI, and code reviews**.',
    keyPoints: [
      'Round 2 format: **45–60 min** with a senior engineer/lead reviewing code snippets, discussing real-world incidents, and testing judgment.',
      'Use the **C-P-D-E** pattern: **Contain → Pinpoint root cause → Defend/Fix & Test → Document & Rollback plan**.',
      'Show collaboration: escalate early when unsure, follow org standards, and verify every fix with tests or rescans.',
    ],
    code: `# Round 2 Scenario Response Framework (C-P-D-E)
1. Contain / Protect  -> Stop immediate risk (rotate key, isolate host, deny access)
2. Pinpoint / Root    -> Check logs, Git history, code path, scope of impact
3. Defend / Fix       -> Apply proper control (parameterize, least priv, patch)
4. Document / Educate -> Write PR change log, rollback steps, add test/pre-commit check`,
    codeLabel: 'Round 2 Framework',
    interviewTip:
      'In Round 2, interviewers value **structured, calm, safe judgment** more than speed. State your assumptions clearly and explain *why* each step reduces risk.',
    visual: {
      title: 'Round 2 — 20 Advanced Flow',
      flow: [
        { label: '1. Contain', sub: 'Stop active risk', tone: 'warn' },
        { label: '2. Investigate', sub: 'Logs & root cause', tone: 'accent' },
        { label: '3. Fix & Test', sub: 'Secure code + verify', tone: 'ok' },
        { label: '4. Document', sub: 'PR · Rollback · Audit', tone: 'muted' },
      ],
      caption: 'Use this 4-step pattern for almost every incident, leak, or bug scenario in Round 2.',
    },
    analogy:
      'Round 2 is the road test with real traffic—show you can stay calm, spot hazards early, apply the right control, and clearly explain your decision to your reviewer.',
    oneLiners: [
      {
        q: 'Golden rule for Round 2 "leaked key" questions?',
        a: 'Always say **revoke/rotate first** — deleting the file or commit alone never invalidates an exposed credential.',
      },
      {
        q: 'Golden rule for Round 2 "hacked server" questions?',
        a: 'Always say **isolate/contain without rebooting/wiping** so volatile logs and RAM evidence are preserved.',
      },
    ],
    interviewQA: [
      {
        level: 'Advanced',
        tag: 'Crypto',
        q: 'Why should passwords be hashed with Argon2id or bcrypt instead of fast SHA-256?',
        a: 'SHA-256 is designed for speed, allowing GPUs to try billions of guesses per second. **Argon2id** (preferred) and **bcrypt** are intentionally slow and memory-hard with configurable cost factors, making offline brute-force cracking vastly more expensive.',
      },
      {
        level: 'Advanced',
        tag: 'Crypto',
        q: 'Explain PKI, Certificate Authorities (CA), and CRL/OCSP in TLS.',
        a: '**PKI** binds a domain/identity to a public key using **X.509 certificates** signed by a trusted **CA**. Browsers verify the signature chain and check whether a certificate was revoked before expiry using **CRL** (Certificate Revocation List) or **OCSP** (real-time status protocol).',
      },
      {
        level: 'Advanced',
        tag: 'Networking',
        q: 'Stateful vs Stateless firewall — which is better and why?',
        a: 'A **stateless** firewall inspects each packet alone against static IP/port rules (fast, simple, but spoofable). A **stateful** firewall maintains a connection-state table so return traffic is allowed only if it matches an established valid session, making it far stronger for host and perimeter defense.',
      },
      {
        level: 'Advanced',
        tag: 'Secure Coding',
        q: 'A script runs `subprocess.run(f"ping -c 1 {host}", shell=True)`. What is the risk and exact fix?',
        a: '**OS Command Injection** — input like `8.8.8.8; id` executes arbitrary commands via the shell. **Fix:** Validate `host` with an allow-list (`ipaddress.ip_address(host)`), pass arguments as a list, and set **`shell=False`**: `subprocess.run(["ping", "-c", "1", host], shell=False, check=True)`.',
      },
      {
        level: 'Advanced',
        tag: 'Secure Coding',
        q: 'What is the difference between Stored, Reflected, and DOM-based XSS?',
        a: '**Stored XSS** persists in the database and hits all viewers. **Reflected XSS** bounces a malicious payload off a URL/query param in the server response. **DOM-based XSS** executes solely in client-side JS when untrusted input is written unsafely into the DOM (e.g., `innerHTML`).',
      },
      {
        level: 'Advanced',
        tag: 'Secure Coding',
        q: 'Why is a JWT unsafe for storing secrets, and what JWT checks must a server always perform?',
        a: 'Standard JWT (JWS) payloads are only **Base64URL-encoded, not encrypted**, so anyone can decode and read them. Always **verify the cryptographic signature**, enforce an explicit **`alg` allow-list** (block `none` and algorithm confusion), validate **`exp`/`iss`/`aud`**, and keep TTL short.',
      },
      {
        level: 'Advanced',
        tag: 'Secure Coding',
        q: 'Why use `hmac.compare_digest()` instead of `==` when checking tokens or hashes in Python?',
        a: 'Standard `==` stops at the first mismatched byte, leaking timing differences (**timing attack**). `hmac.compare_digest()` runs in **constant time** so attackers cannot guess a secret or signature byte-by-byte.',
      },
      {
        level: 'Advanced',
        tag: 'Scenario',
        q: 'You accidentally pushed an AWS API key to GitHub and deleted it in the next commit. Are you safe?',
        a: '**No!** The key remains in Git commit history and bots scrape public repos in seconds. **Steps:** 1) **Revoke/rotate immediately** in AWS IAM, 2) Audit CloudTrail logs for misuse, 3) Rewrite history with `git filter-repo` & force-push, 4) Add `gitleaks` pre-commit hooks and CI secret scanning.',
      },
      {
        level: 'Advanced',
        tag: 'Scenario',
        q: 'A client wants a new feature shipped fast and asks to skip input validation. What do you do?',
        a: 'Explain the concrete business risk (SQLi/data breach costs far more than minutes saved), offer a **fast safe implementation** (allow-list validation + parameterized query), and if pushed to waive security controls, **escalate to your security lead** so any risk acceptance is formally approved and documented.',
      },
      {
        level: 'Advanced',
        tag: 'Scenario',
        q: 'You suspect a Linux server is compromised. Walk through your exact first steps.',
        a: '**Do NOT reboot or wipe it** (destroys volatile RAM evidence). 1) **Contain** by isolating from the network while powered on, 2) **Notify** your lead / IR team, 3) Capture volatile evidence (`date -u`, `who -a`, `ps auxf`, `ss -tulnp`, `last -n 20`) to read-only storage with SHA-256 hashes, 4) Follow **NIST IR**: Eradicate → Recover → Lessons Learned.',
      },
      {
        level: 'Advanced',
        tag: 'Scenario',
        q: 'A PR returns raw Python tracebacks and SQL errors to the client on exception. What do you review?',
        a: 'Raw tracebacks leak internal paths, library versions, and DB schema details. Recommend **logging the full error securely server-side** (scrubbing secrets/PII) and returning a **generic message + reference ID** (e.g., `500 Internal error. Ref: abc123`).',
      },
      {
        level: 'Advanced',
        tag: 'Scenario',
        q: 'A critical CVE affects a package used across 20 production servers. How do you manage patching?',
        a: '1) Confirm affected versions (**asset inventory**), 2) Prioritize by **CVSS + active exploitation (KEV/EPSS) + internet exposure**, 3) Apply interim mitigations (WAF rule / restrict access), 4) **Test in staging** with a rollback plan, 5) Deploy in waves, 6) **Rescan to verify** closure.',
      },
      {
        level: 'Advanced',
        tag: 'Scripting',
        q: 'Python: How do you safely detect brute-force IPs in a multi-GB `/var/log/auth.log`?',
        a: 'Stream line-by-line with `with open(...)` so RAM stays flat, extract IPs using a compiled regex (`r"Failed password.*from (\\d+\\.\\d+\\.\\d+\\.\\d+)"`), count with `collections.Counter`, and alert on IPs exceeding the threshold (`n >= 5`). Similarly, hash large files in 64 KB chunks.',
      },
      {
        level: 'Advanced',
        tag: 'Scripting',
        q: 'Bash: Why put `set -euo pipefail` and quote `"$var"` in security automation scripts?',
        a: '`-e` exits immediately on errors, `-u` fails on unset variables (avoiding catastrophic paths like `rm -rf "$DIR/"`), and `-o pipefail` catches failures inside pipelines. Quoting `"$var"` prevents word-splitting and glob/command injection edge cases.',
      },
      {
        level: 'Advanced',
        tag: 'Hardening',
        q: 'What is the difference between Share and NTFS permissions in Windows?',
        a: 'NTFS applies locally and over the network; Share applies only over the network. When both apply together over a network share, the **most restrictive** effective permission wins. Always grant least-privilege groups instead of `Everyone: Full Control`.',
      },
      {
        level: 'Advanced',
        tag: 'Hardening',
        q: 'What is a CIS Benchmark and how do Level 1 and Level 2 differ?',
        a: 'CIS Benchmarks are prescriptive OS/cloud/container hardening baselines. **Level 1** applies essential low-impact security settings (firewall, password policy, disable root SSH). **Level 2** applies stricter defense-in-depth rules for high-security systems that may impact usability and require staging tests.',
      },
      {
        level: 'Advanced',
        tag: 'Hardening',
        q: 'Which HTTP security headers should a production web app send?',
        a: '`Strict-Transport-Security` (HSTS), `Content-Security-Policy` (CSP), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (anti-clickjacking), and `Referrer-Policy: strict-origin-when-cross-origin`. Also hide server banners (`server_tokens off`).',
      },
      {
        level: 'Advanced',
        tag: 'Hardening',
        q: 'How do you verify a downloaded binary or config file was not tampered with?',
        a: 'Compute its **SHA-256 checksum** (`sha256sum` / `Get-FileHash`) and compare against the official hash retrieved over a separate trusted HTTPS source, and verify its **digital signature** (GPG / Authenticode) when available.',
      },
      {
        level: 'Advanced',
        tag: 'Security+',
        q: 'Explain Zero Trust architecture vs traditional castle-and-moat security.',
        a: 'Castle-and-moat trusted anything inside the corporate network/VPN. **Zero Trust** ("never trust, always verify") continuously validates **user identity (MFA), device health/posture, and least-privilege policy** on every request using micro-segmentation—inside or outside the office.',
      },
      {
        level: 'Advanced',
        tag: 'Code Review',
        q: 'Walk through your top 5 security code review checks and required change documentation.',
        a: '**Code Review:** 1) Server-side AuthN/AuthZ & ownership checks, 2) Allow-list validation + parameterized SQL + escaped output + `shell=False`, 3) No hardcoded secrets/PII, 4) Safe errors & audit logging, 5) Negative security tests & updated dependencies. **Docs:** Risk/ticket ID, exact PR/diff, affected systems, verification proof, and rollback steps.',
      },
    ],
  },

  // ─── Module 8: MCQ Practice (100 Questions, 3 Options) ───
  {
    id: 23,
    category: '8. MCQ Practice (100 Qs)',
    level: 'Intermediate',
    title: '100 IT Security MCQ Test (3 Options)',
    summary:
      'Practice **100 interactive multiple-choice questions** on IT Security with **3 options (`A`, `B`, `C`)** per question. Submit at the end to view your score, filter wrong answers, and read explanations.',
    keyPoints: [
      '100 questions across Fundamentals, Cryptography, Networking, Secure Coding, OS Hardening, Scripting, Git & Docs, and IR/Security+.',
      'Strictly 3 options per question (`A`, `B`, `C`).',
      'Progress is saved automatically in your browser.',
    ],
    code: '',
    codeLabel: 'MCQ Test',
    interviewTip: 'Review every Wrong and Unanswered question after submitting until you score 85%+.',
    visual: {
      title: '100 MCQ Practice',
      flow: [],
      caption: 'Interactive 3-option MCQ quiz with full results breakdown.',
    },
    analogy: 'Fast self-check before your two technical interview rounds.',
    oneLiners: [],
  },

  // ─── Module 9: Scenario-Based MCQs (50 Questions, 3 Options) ───
  {
    id: 24,
    category: '9. Scenario MCQs (50 Qs)',
    level: 'Advanced',
    title: '50 Scenario-Based IT Security MCQs (3 Options)',
    summary:
      'Practice **50 real-world scenario MCQs** tailored for **Engineer – IT Security** interviews: code reviews, secret leaks, Linux/Windows incidents, patching, networking, and client pushback.',
    keyPoints: [
      '50 realistic workplace scenarios with strictly 3 options (`A`, `B`, `C`).',
      'Inline **See Result** & **Next** controls on every question row, plus **Latest 5**, **All Previous**, and **Submit All 50**.',
      'Separate saved progress from the 100-question MCQ set.',
    ],
    code: '',
    codeLabel: 'Scenario MCQs',
    interviewTip: 'Focus on why the right action reduces risk first (contain/rotate/parameterize/escalate).',
    visual: {
      title: '50 Scenario MCQs',
      flow: [],
      caption: 'Interactive scenario-based 3-option MCQ test.',
    },
    analogy: 'Dress rehearsal for Technical Round 2 situational questions.',
    oneLiners: [],
  },
];
