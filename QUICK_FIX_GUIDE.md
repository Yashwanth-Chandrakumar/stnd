# 🚀 Quick Fix & Setup Guide

## 🐛 Errors Fixed

### ✅ 406 Error (Not Acceptable)
**Problem:** Using `.single()` when no row exists  
**Solution:** Changed to `.maybeSingle()` which returns null instead of throwing error

### ✅ 409 Error (Conflict)
**Problem:** Duplicate entries hitting database constraints  
**Solution:** Added pre-checks with proper error handling before insert

---

## ⚡ Quick Setup (2 Minutes)

### Step 1: Update Database
Go to **Supabase Dashboard → SQL Editor**

**If you have existing data:**
```sql
-- Copy and run: supabase-migration-add-referrals.sql
```

**If starting fresh:**
```sql
-- Copy and run: supabase-schema.sql
```

### Step 2: Test It
```bash
npm run dev
```

1. Join waitlist
2. Copy your referral link
3. Open in incognito with `?ref=YOURCODE`
4. Join with different email
5. Check referral count increased ✅

---

## 🎁 Referral Features

- **Unique 8-character codes** (e.g., `ABC12XYZ`)
- **1% discount per referral** (up to 50%)
- **Auto-tracking** in database
- **One-click copy** referral link
- **Real-time counter** display

---

## 📊 Quick Database Check

```sql
-- See all referrals
SELECT name, email, referral_code, referral_count 
FROM waitlist 
ORDER BY referral_count DESC;
```

---

## 🎯 What Users See

### Before Signup (with referral):
```
🔗 "You've been referred! Signing up will give your friend a bonus."
```

### After Signup:
```
✅ You're on the list!

🎁 Invite Friends, Earn Rewards!
   Share your link - earn 1% per friend (up to 50%)
   
   Current Discount: 0%
   
   Your Link: [Copy Button]
   Your Code: ABC12XYZ
```

---

## ✅ Checklist

- [ ] Run migration/schema SQL
- [ ] No console errors
- [ ] Can copy referral link
- [ ] Referral count increases
- [ ] Discount shows correctly

---

## 📁 Files Changed

- ✅ `supabase-schema.sql` - New schema with referrals
- ✅ `supabase-migration-add-referrals.sql` - Migration script
- ✅ `WaitlistModal.tsx` - Fixed errors + referral UI
- ✅ `database.types.ts` - Updated types
- ✅ `REFERRAL_SYSTEM_GUIDE.md` - Full documentation

---

Need help? Check `REFERRAL_SYSTEM_GUIDE.md` for detailed docs!
