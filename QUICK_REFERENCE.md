# 🎯 Quick Reference: Referral System Troubleshooting

## Common Issues & Solutions

### Issue 1: Referral Count Not Updating ❌

**Symptom:** User A refers User B, but User A's `referral_count` stays at 0

**Solution:**
1. Go to Supabase SQL Editor
2. Run `supabase-fix-referral-trigger.sql`
3. Verify trigger exists:
   ```sql
   SELECT * FROM information_schema.triggers 
   WHERE trigger_name = 'auto_increment_referral_count';
   ```

**Root Cause:** Database trigger not properly configured

---

### Issue 2: "Already Registered" Error ❌

**Symptom:** User sees error message when trying to join with existing email/mobile

**Solution:** ✅ FIXED! Now shows their referral data instead

**New Behavior:**
- Shows "Welcome back, [Name]!"
- Displays their referral code
- Shows current discount percentage
- No error message

---

### Issue 3: Referral Link Not Working ❌

**Symptom:** Clicking referral link doesn't show "You've been referred" banner

**Check:**
1. URL should have `?ref=` parameter
2. Referral code exists in database
3. Browser console for errors

**Test:**
```javascript
// In browser console
const params = new URLSearchParams(window.location.search);
console.log('Referral code:', params.get('ref'));
```

---

### Issue 4: Can't Copy Referral Link ❌

**Symptom:** Copy button doesn't work

**Requirements:**
- HTTPS connection (or localhost)
- Modern browser with clipboard API

**Fallback:** Select the text manually and Ctrl+C / Cmd+C

---

### Issue 5: Duplicate Referral Codes ❌

**Symptom:** Two users have the same referral code

**Solution:**
```sql
-- Find duplicates
SELECT referral_code, COUNT(*) 
FROM waitlist 
GROUP BY referral_code 
HAVING COUNT(*) > 1;

-- Fix duplicates
UPDATE waitlist
SET referral_code = generate_referral_code()
WHERE id IN (
  SELECT id FROM (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY referral_code ORDER BY created_at) as rn
    FROM waitlist
  ) WHERE rn > 1
);
```

---

## Quick Test Commands

### Test 1: Check User Data
```sql
SELECT name, email, referral_code, referral_count 
FROM waitlist 
WHERE email = 'your-email@example.com';
```

### Test 2: Verify Referral Chain
```sql
SELECT 
  r1.name as referrer,
  r1.referral_count,
  r2.name as referred
FROM waitlist r1
LEFT JOIN waitlist r2 ON r1.id = r2.referred_by
WHERE r1.email = 'referrer@example.com';
```

### Test 3: Manually Test Trigger
```sql
-- Insert a test user with referral
INSERT INTO waitlist (name, email, mobile, referral_code, referred_by)
VALUES (
  'Test User',
  'test@example.com',
  '0000000000',
  'TEST1234',
  (SELECT id FROM waitlist WHERE email = 'referrer@example.com')
);

-- Check if referrer's count increased
SELECT name, referral_count 
FROM waitlist 
WHERE email = 'referrer@example.com';
```

---

## Environment Setup Checklist

- [ ] Supabase project created
- [ ] Environment variables set (.env file):
  ```
  VITE_SUPABASE_URL=your-project-url
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```
- [ ] Schema applied (run `supabase-schema.sql`)
- [ ] Trigger fixed (run `supabase-fix-referral-trigger.sql`)
- [ ] RLS policies enabled
- [ ] Test user created successfully

---

## Browser Console Tests

### Test Supabase Connection:
```javascript
// Check if Supabase is configured
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);

// Test query
const { data, error } = await supabase.from('waitlist').select('*').limit(1);
console.log('Test query:', data, error);
```

### Test Referral Flow:
```javascript
// Check current URL for referral code
const params = new URLSearchParams(window.location.search);
console.log('Referral code from URL:', params.get('ref'));

// Generate test referral link
const code = 'TEST1234';
const link = `${window.location.origin}${window.location.pathname}?ref=${code}`;
console.log('Test referral link:', link);
```

---

## Performance Checks

### Database Indexes (should exist):
```sql
SELECT indexname, indexdef 
FROM pg_indexes 
WHERE tablename = 'waitlist';
```

**Expected indexes:**
- `idx_waitlist_email`
- `idx_waitlist_mobile`
- `idx_waitlist_referral_code`
- `idx_waitlist_referred_by`
- `idx_waitlist_created_at`

---

## Security Checklist

- [ ] RLS enabled on waitlist table
- [ ] Public can INSERT (for signup)
- [ ] Public can SELECT (for referral lookup)
- [ ] Authenticated users can SELECT all
- [ ] No public DELETE or UPDATE
- [ ] Referral codes are 8 characters (hard to guess)
- [ ] Unique constraints on email, mobile, referral_code

---

## Monitoring Queries

### Top Referrers:
```sql
SELECT name, email, referral_count 
FROM waitlist 
WHERE referral_count > 0 
ORDER BY referral_count DESC 
LIMIT 10;
```

### Recent Signups:
```sql
SELECT name, email, created_at 
FROM waitlist 
ORDER BY created_at DESC 
LIMIT 10;
```

### Referral Conversion Rate:
```sql
SELECT 
  COUNT(*) FILTER (WHERE referred_by IS NOT NULL) as referred_users,
  COUNT(*) as total_users,
  ROUND(100.0 * COUNT(*) FILTER (WHERE referred_by IS NOT NULL) / COUNT(*), 2) as conversion_rate
FROM waitlist;
```

---

## Emergency Reset (Use with Caution!)

### Reset All Referral Counts:
```sql
UPDATE waitlist SET referral_count = 0;
```

### Recalculate All Referral Counts:
```sql
WITH counts AS (
  SELECT referred_by, COUNT(*) as cnt
  FROM waitlist
  WHERE referred_by IS NOT NULL
  GROUP BY referred_by
)
UPDATE waitlist
SET referral_count = COALESCE(counts.cnt, 0)
FROM counts
WHERE waitlist.id = counts.referred_by;
```

### Delete All Test Data:
```sql
DELETE FROM waitlist 
WHERE email LIKE '%test%' OR email LIKE '%example%';
```

---

## Support Resources

1. **Supabase Docs:** https://supabase.com/docs
2. **React Docs:** https://react.dev
3. **Vite Docs:** https://vitejs.dev

## Success Indicators ✅

Your referral system is working if:
- ✅ New users get unique referral codes
- ✅ Existing users see their data (no errors)
- ✅ Referral count increments automatically
- ✅ Discount percentage displays correctly
- ✅ Copy button works and shows feedback
- ✅ Referral banner appears for ?ref= links
- ✅ No 406, 409, or PGRST116 errors in console
