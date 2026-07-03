# Security Specifications & Rules Blueprint (Payload-First TDD)

## 1. Data Invariants
1. **Chapters Isolation**: Chapters can only be created, modified, or deleted by authenticated Administrators. Public reads are allowed for active registered students.
2. **User Identity Self-Isolation**: A user profile can only be read or written by the owner themselves (`request.auth.uid == userId`) or an Administrator.
3. **Privilege Escalation Prevention**: Standard users are strictly forbidden from modifying or self-assigning high-clearance properties such as `role` (e.g. promoting themselves to 'teacher' or 'admin').
4. **Milestone Progress Isolation**: A student's chapter read milestones (`modules/{userId}`) can only be updated/read by that specific student (`request.auth.uid == userId`).
5. **Leaderboard Integrity**:
   - Any user can read the leaderboard.
   - Creating a leaderboard entry requires setting the payload's `uid` to match the authenticated user's `uid` to prevent identity spoofing.
   - Leaderboard entries are immutable once written; deletion or alteration is restricted to Administrators.
6. **Temporal & Key Safety**: Timestamp operations must strictly align with the server timestamp (`request.time`). Custom IDs must be validated using `isValidId()`.

---

## 2. The "Dirty Dozen" Malicious Payloads
The following payloads are crafted to test the robustness of the rules. All of these must fail with `PERMISSION_DENIED`.

1. **Self-Promotion Exploit**: User `std_01` attempts to write `role: "admin"` to their profile.
2. **Profile Hijacking**: User `std_01` attempts to modify user `std_02`'s profile.
3. **Chapter Vandalism**: User `std_01` (student) attempts to edit or delete chapter `unit1_networking`.
4. **Leaderboard Identity Spoofing**: User `std_01` attempts to post a leaderboard high score on behalf of user `std_02`.
5. **Leaderboard Tampering**: User `std_01` attempts to update/lower another user's posted leaderboard entry.
6. **Ghost Injection (Shadow Fields)**: User attempts to write an user profile with unrecognized fields (e.g. `hack: "yes"`).
7. **Type Mismatch Attack**: User attempts to save an integer instead of a string in the chapter title field.
8. **Malicious ID Injection (Resource Poisoning)**: User attempts to save a milestone with a 10KB junk string as the document ID.
9. **Progress Impersonation**: User `std_01` attempts to read/write `modules/std_02`.
10. **Pre-Dated Timestamps**: User attempts to supply a client-generated timestamp instead of a server timestamp during profile update.
11. **Negative Score Attack**: User attempts to log a leaderboard score of `-5000`.
12. **Blanket Database Wipe**: Non-admin attempts to perform a batch delete across chapters or the leaderboard.

---

## 3. Test Cases (firestore.rules.test.ts template reference)
Since this environment is a browser-compat applet utilizing direct client-side integration and we want to ensure rapid deployment, we have laid out the strict assertion rules matching these scenarios directly inside our security rules configuration.
