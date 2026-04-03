# Jackpot Trade

## Current State
A premium dark trading education website with:
- Loading screen, sticky header, hero section, stats, about, learn, edge, disclaimer, footer
- LoginModal component (localStorage-based, no real backend) with name/email/phone fields
- Backend: empty actor (`actor {}`)
- Authorization component already installed (caffeine.lock.json)
- No real user storage, no admin dashboard, no CSV export

## Requested Changes (Diff)

### Add
- **User Registration Backend**: Motoko actor with functions to:
  - Register a user (name, mobile, optional email) — returns success or error (duplicate mobile, invalid format)
  - Get all users (admin only)
  - Get users registered today (admin only)
  - Get total user count
  - Search users by name or mobile
  - Filter users by date range
  - Auto-capture registration timestamp per user
- **Admin Dashboard Page** (`/admin`): Secure admin login using the authorization component; shows:
  - Total users count + today's registrations
  - Full user table (Name, Phone, Email, Date/Time)
  - Search bar (name or phone)
  - Date filter (Today / Last 7 days / Custom range)
  - Download all users CSV button
  - Download filtered users CSV button
- **Registration Form (public)**: Replace existing localStorage LoginModal with real backend registration:
  - Fields: Full Name (required), Mobile Number (required, Indian 10-digit starting with 6/7/8/9), Email (optional, valid format)
  - No OTP — instant registration
  - Duplicate mobile number error: "This mobile number is already registered"
  - Invalid Indian mobile: "Please enter a valid Indian mobile number"
  - Success state: welcome message + stored in backend
- **CSV Export**: Frontend generates CSV from backend data and triggers browser download

### Modify
- `LoginModal.tsx` → `RegistrationModal.tsx`: Replace localStorage logic with backend API call; update validation to Indian mobile rules; email becomes optional
- `App.tsx`: Wire up new registration modal; add `/admin` route
- `backend.d.ts`: Updated by code generator with new types and APIs

### Remove
- localStorage-based user storage (replaced by backend)

## Implementation Plan
1. Select `authorization` component (already present in lock file — confirm)
2. Generate Motoko backend with: user record type, stable storage map keyed by mobile, registerUser, getAllUsers, getTodayUsers, getUserCount, searchUsers, filterByDateRange, admin-only guards using authorization mixin
3. Frontend tasks:
   a. Update RegistrationModal — call backend registerUser, Indian mobile validation, optional email, show errors from backend
   b. Create AdminPage component — admin login (Internet Identity or secret), dashboard stats, user table, search/filter, CSV download
   c. Update App.tsx to add /admin route and wire new modal
   d. Update DashboardBanner to reflect backend registration state
