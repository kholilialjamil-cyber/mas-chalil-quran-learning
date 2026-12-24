# Security Specification — Mas Chalil Quran Learning

## 1. Data Invariants
- Every user profile `/users/{userId}` belongs strictly to `userId == request.auth.uid`; users cannot self-assign `role: 'admin'`.
- Subcollections (`/progress`, `/quizResults`, `/gameScores`, `/activity`) strictly belong to `userId == request.auth.uid` and carry `ownerId == request.auth.uid`.
- Admin privileges require `request.auth.token.email_verified == true` matching `kholilialfaqir42@gmail.com` OR an existing document at `/admins/{request.auth.uid}`.
- Public curriculum collections (`customLessons`, `customQuestions`, `gameCategories`, `references`) are read-only for students and writable strictly by verified admins.
- All timestamps (`createdAt`, `updatedAt`) are enforced to equal `request.time`.
- All strings have explicit `.size()` bounds, arrays have `.size()` caps plus element type check on index 0.

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Self-Admin Escalation on Create**: `{ uid: "u1", role: "admin", ... }` -> Denied (`role == 'student'`).
2. **Role Mutation on Update**: `{ role: "admin", updatedAt: serverTimestamp() }` -> Denied (`role` omitted from user update `hasOnly`).
3. **Cross-User Profile Read**: User A reads `/users/userB` -> Denied (`isOwner` or `isAdmin`).
4. **Shadow Ghost Field**: `{ uid: "u1", displayName: "A", isVerified: true, ... }` -> Denied (`hasOnly`).
5. **Unverified Admin Email Spoof**: Token email equals admin email with `email_verified: false` -> Denied.
6. **Student Creates Custom Lesson**: Non-admin creates `/customLessons/l1` -> Denied (`isAdmin()`).
7. **Spoofed Owner on Subcollection**: User A writes `/users/userA/progress/p1` with `ownerId: "userB"` -> Denied.
8. **Oversized Display Name**: `displayName` > 100 characters -> Denied.
9. **Client Timestamp Forgery**: `createdAt: "2020-01-01"` instead of `request.time` -> Denied.
10. **Invalid Document ID Poisoning**: ID containing spaces or > 128 chars -> Denied (`isValidId`).
11. **Unbounded Options Array in Custom Question**: `options` length > 6 or non-string element -> Denied.
12. **Blanket User Listing by Student**: Non-admin lists `/users` -> Denied (`allow list: if isAdmin()`).
