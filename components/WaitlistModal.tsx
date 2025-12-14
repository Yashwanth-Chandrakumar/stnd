import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Lock, CheckCircle, Copy, Check, Share2 } from 'lucide-react';
import { Button } from './Button';
import { supabase } from '../lib/supabase';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Generate a unique referral code
const generateReferralCode = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referralCode, setReferralCode] = useState<string>('');
  const [referralCount, setReferralCount] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [referredBy, setReferredBy] = useState<string | null>(null);
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [userName, setUserName] = useState<string>('');

  // Check for referral code in URL on mount
  useEffect(() => {
    if (isOpen) {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        setReferredBy(ref);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // Check if email already exists - use maybeSingle() to avoid 406 error
      const { data: emailCheck, error: emailCheckError } = await supabase
        .from('waitlist')
        .select('*')
        .eq('email', formData.email)
        .maybeSingle();

      if (emailCheckError && emailCheckError.code !== 'PGRST116') {
        throw emailCheckError;
      }

      if (emailCheck) {
        // User already exists - show their referral data
        setUserName(emailCheck.name);
        setReferralCode(emailCheck.referral_code);
        setReferralCount(emailCheck.referral_count);
        setIsExistingUser(true);
        setSubmitted(true);
        setLoading(false);
        return;
      }

      // Check if mobile already exists - use maybeSingle() to avoid 406 error
      const { data: mobileCheck, error: mobileCheckError } = await supabase
        .from('waitlist')
        .select('*')
        .eq('mobile', formData.mobile)
        .maybeSingle();

      if (mobileCheckError && mobileCheckError.code !== 'PGRST116') {
        throw mobileCheckError;
      }

      if (mobileCheck) {
        // User already exists - show their referral data
        setUserName(mobileCheck.name);
        setReferralCode(mobileCheck.referral_code);
        setReferralCount(mobileCheck.referral_count);
        setIsExistingUser(true);
        setSubmitted(true);
        setLoading(false);
        return;
      }

      // Generate unique referral code
      let newReferralCode = generateReferralCode();
      let codeExists = true;
      
      // Ensure the referral code is unique
      while (codeExists) {
        const { data: codeCheck } = await supabase
          .from('waitlist')
          .select('referral_code')
          .eq('referral_code', newReferralCode)
          .maybeSingle();
        
        if (!codeCheck) {
          codeExists = false;
        } else {
          newReferralCode = generateReferralCode();
        }
      }

      // Get referrer ID if there's a referral code
      let referrerId: string | null = null;
      if (referredBy) {
        const { data: referrer } = await supabase
          .from('waitlist')
          .select('id')
          .eq('referral_code', referredBy)
          .maybeSingle();
        
        if (referrer) {
          referrerId = referrer.id;
        }
      }

      // Insert new waitlist entry
      const { error: supabaseError } = await supabase
        .from('waitlist')
        .insert({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          referral_code: newReferralCode,
          referred_by: referrerId
        });

      if (supabaseError) {
        throw supabaseError;
      }
      
      setUserName(formData.name);
      setReferralCode(newReferralCode);
      setReferralCount(0);
      setIsExistingUser(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', mobile: '' });
    } catch (err: any) {
      console.error('Error submitting to waitlist:', err);
      setError(err.message || 'Failed to join waitlist. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getReferralLink = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?ref=${referralCode}`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getReferralLink());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getDiscountPercentage = () => {
    return Math.min(referralCount, 50);
  };

  const handleClose = () => {
    setSubmitted(false);
    setReferralCode('');
    setReferralCount(0);
    setCopied(false);
    setError(null);
    setIsExistingUser(false);
    setUserName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stnd-text/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative z-10 overflow-hidden animate-fade-in-up">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-stnd-text/50 hover:text-stnd-text hover:bg-stnd-surface rounded-full transition-colors focus:outline-none z-10"
        >
          <X size={20} />
        </button>
        
        <div className="p-8">
          {!submitted ? (
            <>
              <h3 className="text-2xl font-bold text-stnd-text mb-2">Join the waitlist</h3>
              <p className="text-stnd-text/60 mb-6 text-sm">
                Get early access to authorized drops and an exclusive launch discount.
              </p>
              
              {referredBy && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm flex items-center gap-2">
                  <Share2 size={16} />
                  <span>You've been referred! Signing up will give your friend a bonus.</span>
                </div>
              )}
              
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                <div>
                  <label htmlFor="name" className="sr-only">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stnd-surface border border-transparent focus:border-stnd-accent focus:bg-white focus:ring-0 transition-all outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stnd-surface border border-transparent focus:border-stnd-accent focus:bg-white focus:ring-0 transition-all outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="sr-only">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    required
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stnd-surface border border-transparent focus:border-stnd-accent focus:bg-white focus:ring-0 transition-all outline-none"
                  />
                </div>
                <Button type="submit" fullWidth className="group" disabled={loading}>
                  {loading ? 'Joining...' : 'Join the waitlist'}
                  {!loading && <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </Button>
                
                <div className="flex items-center justify-center text-xs text-stnd-muted gap-1 pt-2">
                  <Lock size={10} />
                  <span>No spam, ever. Just launch updates.</span>
                </div>
              </form>
            </>
          ) : (
            <div className="py-4 flex flex-col items-center text-center animate-fade-in">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {isExistingUser ? `Welcome back, ${userName.split(' ')[0]}!` : "You're on the list!"}
              </h3>
              <p className="text-stnd-text/70 mb-6 text-sm">
                {isExistingUser 
                  ? "You're already registered! Here's your referral information."
                  : "Thanks for joining STND. Keep an eye on your inbox for your exclusive launch invite."}
              </p>

              {/* Referral Section */}
              <div className="w-full bg-gradient-to-br from-stnd-accent/10 to-stnd-accent/5 rounded-xl p-6 mb-6 border border-stnd-accent/20">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Share2 className="text-stnd-accent" size={20} />
                  <h4 className="font-bold text-stnd-text">Invite Friends, Earn Rewards!</h4>
                </div>
                
                <p className="text-sm text-stnd-text/70 mb-4">
                  Share your unique link below. For each friend who joins, you'll earn <strong>1% off</strong> your order — up to <strong>50% total discount!</strong>
                </p>

                {/* Current Discount Display */}
                <div className="bg-white rounded-lg p-4 mb-4 border border-stnd-accent/20">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-stnd-accent mb-1">
                      {getDiscountPercentage()}%
                    </div>
                    <div className="text-xs text-stnd-text/60">
                      Current Discount ({referralCount} {referralCount === 1 ? 'referral' : 'referrals'})
                    </div>
                    {referralCount < 50 && (
                      <div className="text-xs text-stnd-text/50 mt-2">
                        {50 - referralCount} more {50 - referralCount === 1 ? 'referral' : 'referrals'} to max discount
                      </div>
                    )}
                  </div>
                </div>

                {/* Referral Link */}
                <div className="mb-3">
                  <label className="text-xs font-medium text-stnd-text/70 block mb-2">Your Referral Link</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={getReferralLink()}
                      className="flex-1 px-3 py-2 bg-white border border-stnd-accent/30 rounded-lg text-sm text-stnd-text/80 focus:outline-none focus:border-stnd-accent"
                      onClick={(e) => e.currentTarget.select()}
                    />
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 bg-stnd-accent text-white rounded-lg hover:bg-stnd-accent/90 transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      {copied ? (
                        <>
                          <Check size={16} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Referral Code Display */}
                <div className="text-center pt-3 border-t border-stnd-accent/20">
                  <span className="text-xs text-stnd-text/60">Your Code: </span>
                  <span className="text-sm font-mono font-bold text-stnd-accent">{referralCode}</span>
                </div>
              </div>

              <Button variant="outline" onClick={handleClose} fullWidth>
                Close
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};