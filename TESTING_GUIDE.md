# Testing Your Waitlist

This guide will help you test all the features of your waitlist implementation.

## Prerequisites

Make sure you've completed the setup:
- ✅ Created Supabase project
- ✅ Added credentials to `.env` file
- ✅ Run `supabase-schema.sql` in Supabase SQL Editor
- ✅ Dev server is running (`npm run dev`)

## Test Cases

### ✅ Test 1: Successful Registration

**Steps:**
1. Open your app in browser
2. Click "Join Waitlist" button
3. Fill in the form:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Mobile: `1234567890`
4. Click "Join the waitlist"

**Expected Result:**
- ⏳ Button shows "Joining..." (loading state)
- ✅ Success screen appears with green checkmark
- 📧 "You're on the list!" message shown
- 💾 Check Supabase Table Editor → data is saved

---

### ❌ Test 2: Duplicate Email Prevention

**Steps:**
1. Click "Join Waitlist" again
2. Fill in the form:
   - Name: `Jane Smith`
   - Email: `john@example.com` (same as Test 1)
   - Mobile: `9876543210` (different)
3. Click "Join the waitlist"

**Expected Result:**
- ⚠️ Red error message appears:
  - "This email is already registered on our waitlist."
- ❌ Form submission fails
- 💾 No new entry in database

---

### ❌ Test 3: Duplicate Mobile Prevention

**Steps:**
1. Fill in the form:
   - Name: `Bob Johnson`
   - Email: `bob@example.com` (different)
   - Mobile: `1234567890` (same as Test 1)
2. Click "Join the waitlist"

**Expected Result:**
- ⚠️ Red error message appears:
  - "This mobile number is already registered on our waitlist."
- ❌ Form submission fails
- 💾 No new entry in database

---

### ✅ Test 4: Multiple Unique Registrations

**Steps:**
1. Fill in completely unique details:
   - Name: `Alice Williams`
   - Email: `alice@example.com`
   - Mobile: `5555555555`
2. Click "Join the waitlist"

**Expected Result:**
- ✅ Success! New entry created
- 💾 Check Supabase → 2 entries total

---

### 🔄 Test 5: Form Validation

**Steps:**
1. Try submitting with empty fields
2. Try invalid email format (e.g., `notanemail`)

**Expected Result:**
- ⚠️ Browser shows HTML5 validation errors
- ❌ Form doesn't submit

---

### 🎨 Test 6: UI States

**Steps:**
1. Open modal
2. Start typing in inputs
3. Click submit
4. After success, click "Close"

**Expected Result:**
- 🎯 Inputs get focus border on click
- ⏳ Button disabled while loading
- ✨ Smooth animations
- 🔄 Form resets after closing

---

## View Your Data in Supabase

1. Go to Supabase Dashboard
2. Click **Table Editor** in sidebar
3. Select **waitlist** table
4. You should see all entries with:
   - Unique ID (UUID)
   - Name, Email, Mobile
   - Created timestamp

## Check for Errors

### Open Browser Console (DevTools)

**Chrome/Edge:** `Cmd+Option+J` (Mac) or `F12` (Windows)
**Firefox:** `Cmd+Option+K` (Mac) or `F12` (Windows)
**Safari:** `Cmd+Option+C` (enable Developer menu first)

Look for:
- ✅ No errors = Everything works!
- ❌ Red errors = Check `.env` credentials

## Common Error Messages

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Failed to join waitlist" | Connection issue | Check `.env` credentials |
| "This email is already registered" | Duplicate email | Expected behavior ✅ |
| "This mobile number is already registered" | Duplicate mobile | Expected behavior ✅ |
| Network error in console | Supabase URL wrong | Verify `VITE_SUPABASE_URL` |
| 401 Unauthorized | API key wrong | Verify `VITE_SUPABASE_ANON_KEY` |

## Testing Checklist

Use this checklist to verify everything works:

- [ ] New user can join waitlist
- [ ] Success message appears
- [ ] Data appears in Supabase
- [ ] Duplicate email shows error
- [ ] Duplicate mobile shows error
- [ ] Form validation works
- [ ] Loading state shows
- [ ] Modal opens/closes properly
- [ ] No console errors
- [ ] Timestamps are correct

## Advanced Testing

### Test Database Constraints Directly

You can test unique constraints in Supabase SQL Editor:

```sql
-- This should fail (duplicate email)
INSERT INTO waitlist (name, email, mobile)
VALUES ('Test User', 'john@example.com', '9999999999');

-- This should fail (duplicate mobile)
INSERT INTO waitlist (name, email, mobile)
VALUES ('Test User', 'unique@example.com', '1234567890');

-- This should succeed
INSERT INTO waitlist (name, email, mobile)
VALUES ('Test User', 'unique@example.com', '9999999999');
```

### Export Waitlist Data

In Supabase Table Editor:
1. Click the **waitlist** table
2. Click **⋮** menu (three dots)
3. Select **Download as CSV**

## Reset Test Data

To clear all test entries:

```sql
-- ⚠️ WARNING: This deletes ALL waitlist entries!
DELETE FROM waitlist;
```

Or delete individual entries in Table Editor (click row → Delete).

## Success Criteria

Your waitlist is working perfectly when:
- ✅ Users can successfully join
- ✅ Duplicate emails are prevented
- ✅ Duplicate mobiles are prevented
- ✅ All data saves to Supabase
- ✅ Error messages are user-friendly
- ✅ No console errors appear

## Next Steps After Testing

Once everything works:
1. 🚀 Deploy your application
2. 📧 Set up email notifications
3. 📊 Create analytics dashboard
4. 🎁 Plan your launch campaign

---

**Happy Testing! 🎉**

If you encounter issues, check `SUPABASE_SETUP.md` for troubleshooting.
