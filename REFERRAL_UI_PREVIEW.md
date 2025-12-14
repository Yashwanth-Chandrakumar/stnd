# 🎨 Referral UI Preview

## What Users Will See After Joining

```
┌─────────────────────────────────────────────┐
│                                             │
│            ✅ You're on the list!           │
│                                             │
│   Thanks for joining STND. Keep an eye     │
│   on your inbox for your exclusive         │
│   launch invite.                           │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │  🔗 Invite Friends, Earn Rewards!      │ │
│ │                                         │ │
│ │  Share your unique link below. For     │ │
│ │  each friend who joins, you'll earn    │ │
│ │  1% off your order — up to 50% total  │ │
│ │  discount!                              │ │
│ │                                         │ │
│ │  ┌───────────────────────────────────┐ │ │
│ │  │         Current Discount          │ │ │
│ │  │                                   │ │ │
│ │  │            25%                    │ │ │
│ │  │     (25 referrals)                │ │ │
│ │  │                                   │ │ │
│ │  │   25 more referrals to max        │ │ │
│ │  └───────────────────────────────────┘ │ │
│ │                                         │ │
│ │  Your Referral Link                    │ │
│ │  ┌────────────────────┬──────────────┐ │ │
│ │  │ yoursite.com?ref=  │ [📋 Copy]   │ │ │
│ │  │ ABC12345           │              │ │ │
│ │  └────────────────────┴──────────────┘ │ │
│ │                                         │ │
│ │  Your Code: ABC12345                   │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│            [Close]                          │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Color Scheme

- **Background Gradient:** Light accent color (stnd-accent/10 to stnd-accent/5)
- **Border:** Accent color with opacity (stnd-accent/20)
- **Icons:** Accent color
- **Discount Number:** Large, bold, accent color (3xl font)
- **Copy Button:** Solid accent background, white text
- **Success (Copied):** Green checkmark with "Copied!" text

---

## States

### State 1: Zero Referrals
```
Current Discount: 0%
(0 referrals)
50 more referrals to max discount
```

### State 2: Some Referrals (e.g., 15)
```
Current Discount: 15%
(15 referrals)
35 more referrals to max discount
```

### State 3: Max Referrals (50+)
```
Current Discount: 50%
(50 referrals)
[No "more referrals" text shown]
```

---

## Interactive Elements

### Copy Button - Default
```
┌──────────────┐
│ 📋 Copy     │
└──────────────┘
```

### Copy Button - After Click (2 seconds)
```
┌──────────────┐
│ ✓ Copied!   │
└──────────────┘
```

### Referral Link Input
- Click to auto-select all text
- Read-only (can't edit)
- Border highlights on focus

---

## Mobile Responsive

On mobile devices:
- Card takes full width
- Copy button stacks below link (if needed)
- Font sizes adjust appropriately
- Padding optimized for thumb interaction

---

## Animations

1. **Modal Open:** Fade in + slide up
2. **Copy Button:** 
   - Hover: Slight opacity change
   - Click: Icon swap (Copy → Check)
3. **Success Screen:** Fade in

---

## Accessibility

- ✅ All buttons have proper labels
- ✅ Input can be selected for manual copy
- ✅ Good color contrast ratios
- ✅ Keyboard navigable
- ✅ Screen reader friendly

---

## When Joining Via Referral Link

Before the form, users see:

```
┌─────────────────────────────────────────────┐
│  🔗 You've been referred! Signing up will  │
│     give your friend a bonus.              │
└─────────────────────────────────────────────┘
```

- **Blue background** (blue-50)
- **Blue border** (blue-200)
- **Blue text** (blue-700)
- **Share icon** (Share2)

---

## Copy-to-Clipboard Flow

```
User clicks Copy button
    ↓
Text copied to clipboard
    ↓
Button changes to "✓ Copied!"
    ↓
Wait 2 seconds
    ↓
Button changes back to "📋 Copy"
```

---

## Pro Tips for Users

**Displayed in the card:**
- Each friend = 1% discount
- Maximum discount: 50%
- No limit on referrals (count keeps going)
- Discount applies at checkout
- Link never expires

---

This is what your professional, conversion-optimized referral system looks like! 🎉
