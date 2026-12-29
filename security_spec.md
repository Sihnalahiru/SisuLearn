# SisuLearn 10 Security Specification (Payload-First TDD)

## Data Invariants
1. Admin full read/write access is granted **only** to verified Google accounts whose email matches `madusankal@cclk.lk` or `madusanka.lahiru@gmail.com` (`request.auth.token.email_verified == true`).
2. Standard students may access **only** documents under `/users/{request.auth.uid}` and must have `ownerUid == request.auth.uid`.
3. Parent contact details (`whatsappPhone`) and `parentPinHash` live exclusively inside the PII-isolated `/users/{userId}/private/security` document.
4. Every string field is bounded with explicit `.size()` checks; every document ID is validated via `isValidId()`.
5. Timestamps `createdAt` and `updatedAt` are validated against server `request.time`.
6. No blanket `isSignedIn()` reads or unbounded `allow list` queries are permitted.

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof:** `email: "madusankal@cclk.lk", email_verified: false` reading `/users/otherUid`.
2. **Unauthorized Third-Party Admin Attempt:** `email: "hacker@example.com", email_verified: true` reading `/users/otherUid`.
3. **Cross-Tenant Profile Read:** Student A (`uidA`) reading `/users/uidB`.
4. **Cross-Tenant PII Leak:** Student A (`uidA`) reading `/users/uidB/private/security`.
5. **Shadow Field Injection on Create:** Creating `/users/uidA` with extra key `"isAdmin": true`.
6. **Owner UID Spoofing:** Creating `/users/uidA/bookmarks/b1` with `ownerUid: "uidB"`.
7. **Immutable Field Tampering:** Updating `/users/uidA` changing `createdAt` or `ownerUid`.
8. **Invalid ID Poisoning:** Writing to `/users/uidA/bookmarks/` with a 200-char ID or invalid characters (`../bad`).
9. **Value Poisoning (Type/Bounds):** Updating `xp` to a negative number (`-500`) or `displayName` to a 5,000-character string.
10. **Invalid Enum Rank:** Setting `rank: "SuperAdmin"` outside `["Beginner", "Scholar", "O/L Champion"]`.
11. **Client Timestamp Forgery:** Creating `/users/uidA/dailyMetrics/2026-12-28` with a spoofed `updatedAt` instead of `request.time`.
12. **Unscoped Collection Scraping:** Listing `/users` or `/users/uidB/mistakeBank` as a non-admin student.
