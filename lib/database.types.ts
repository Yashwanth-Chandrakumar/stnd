// Database types for Supabase tables

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string; // UNIQUE
  mobile: string; // UNIQUE
  referral_code: string; // UNIQUE
  referred_by: string | null;
  referral_count: number;
  created_at: string;
  updated_at: string;
}

export interface WaitlistInsert {
  name: string;
  email: string; // UNIQUE - will fail if duplicate
  mobile: string; // UNIQUE - will fail if duplicate
  referral_code: string; // UNIQUE - auto-generated
  referred_by?: string | null; // UUID of referrer
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      waitlist: {
        Row: WaitlistEntry;
        Insert: WaitlistInsert;
        Update: Partial<WaitlistInsert>;
      };
    };
  };
}
