-- Fix for Referral Count Trigger
-- Run this in Supabase SQL Editor if referral counts aren't updating

-- Drop existing trigger and function to recreate them
DROP TRIGGER IF EXISTS auto_increment_referral_count ON waitlist;
DROP FUNCTION IF EXISTS increment_referral_count();

-- Recreate the function to increment referral count
CREATE OR REPLACE FUNCTION increment_referral_count()
RETURNS TRIGGER AS $$
BEGIN
  -- Only increment if referred_by is not null
  IF NEW.referred_by IS NOT NULL THEN
    UPDATE waitlist
    SET referral_count = referral_count + 1
    WHERE id = NEW.referred_by;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Recreate the trigger
CREATE TRIGGER auto_increment_referral_count
  AFTER INSERT ON waitlist
  FOR EACH ROW
  EXECUTE FUNCTION increment_referral_count();

-- Verify the trigger exists
SELECT 
  trigger_name, 
  event_manipulation, 
  event_object_table, 
  action_statement 
FROM information_schema.triggers 
WHERE trigger_name = 'auto_increment_referral_count';

-- Test query to see current referral data
SELECT 
  name,
  email,
  referral_code,
  referral_count,
  referred_by,
  created_at
FROM waitlist
ORDER BY created_at DESC
LIMIT 10;
