# Security Specification — Freedom Fest Firestore Rules

## 1. Data Invariants
1. **PII Isolation on `/newsletter_subscribers/{subscriberId}`**: Email addresses are personally identifiable information (PII). Public visitors may submit (`create`) an email address without signing in, but **cannot** `get`, `list`, `update`, or `delete` any document in `/newsletter_subscribers`.
2. **Strict Schema & Size Bounds**: Every `/newsletter_subscribers` document must contain exactly `email` (valid email regex, 5–160 chars), `source` (`'newsletter'` or `'arrival-updates'`), and `createdAt` (`request.time`). Any extra/shadow field or spoofed timestamp is rejected.
3. **Immutable Records**: `allow update: if false;` on both `/newsletter_subscribers` and `/admins` prevents post-creation tampering or update-gap privilege escalation.
4. **Verified Admin Only**: Reading, listing, or deleting subscribers requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped organiser email (`simonbeasley@gmail.com`) or an existing `/admins/{uid}` document.
5. **Path ID Poisoning Guard**: Single-document operations validate `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, 1–128 chars).

## 2. "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/newsletter_subscribers` -> Denied (`isAdmin()` false).
2. **Non-Admin Signed-In List Scrape**: Signed-in verified user `guest@example.com` tries `list` on `/newsletter_subscribers` -> Denied (`isAdmin()` false).
3. **Email Spoofing Without Verification**: Signed-in user with `email: "simonbeasley@gmail.com"` and `email_verified: false` tries `list` on `/newsletter_subscribers` -> Denied (`isVerifiedUser()` false).
4. **Shadow Field Injection**: Public `create` on `/newsletter_subscribers/abc123` with `{ email: "a@b.co.uk", source: "newsletter", createdAt: serverTimestamp, isAdmin: true }` -> Denied (`hasOnly` check).
5. **Missing Required Field**: Public `create` with `{ email: "a@b.co.uk", createdAt: serverTimestamp }` (missing `source`) -> Denied (`hasAll` check).
6. **Spoofed Timestamp**: Public `create` with client-supplied past date `createdAt: "2020-01-01T00:00:00Z"` -> Denied (`createdAt == request.time`).
7. **Invalid Email String**: Public `create` with `{ email: "not-an-email", source: "newsletter", createdAt: serverTimestamp }` -> Denied (`isValidEmail` regex).
8. **Denial-of-Wallet Oversized Email**: Public `create` with a 500-character email string -> Denied (`email.size() <= 160`).
9. **Path Variable Poisoning**: Public `create` with document ID containing spaces or special characters -> Denied (`isValidId` check).
10. **Invalid Source Enum**: Public `create` with `source: "spam-bot"` -> Denied (`source in ['newsletter', 'arrival-updates']`).
11. **Self-Admin Escalation**: Verified non-admin user tries `create` on `/admins/{theirUid}` -> Denied (`isAdmin()` required).
12. **Visitor Update/Delete**: Public or non-admin user tries `update` or `delete` on `/newsletter_subscribers/{id}` -> Denied (`update: if false`, `delete: if isAdmin()`).
