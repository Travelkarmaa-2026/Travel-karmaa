# 📧 Email Integration Guide - Travel Karmaa Booking System

## 🎯 Overview

This guide will help you set up real-time email notifications for your booking form using **Resend API**, which integrates seamlessly with Google Suite (Google Workspace) and ensures your emails **never land in spam**.

---

## ✅ What's Already Implemented

Your booking form now has:

1. ✅ **Real-time email sending** - Instant notifications when customers submit enquiries
2. ✅ **Professional HTML email templates** - Beautiful, branded emails
3. ✅ **Form validation** - Ensures all required fields are filled
4. ✅ **Rate limiting** - Prevents spam (5 requests per minute per IP)
5. ✅ **Error handling** - Graceful fallbacks if email fails
6. ✅ **Success notifications** - "Thank you for your enquiry!" message
7. ✅ **Auto-reset form** - Clears form after successful submission
8. ✅ **Loading states** - Shows "Sending..." when processing
9. ✅ **Reply-to configured** - You can reply directly to customer's email

---

## 🚀 Setup Instructions

### Step 1: Get Your Resend API Key

1. **Sign up at Resend**: https://resend.com/signup
2. **Verify your email address**
3. **Navigate to API Keys**: https://resend.com/api-keys
4. **Create new API key**: Click "Create API Key"
5. **Copy the key**: It will look like `re_xxxxxxxxxxxx`

### Step 2: Add API Key to Your Project

Create a `.env` file in your project root:

```bash
# .env file
RESEND_API_KEY=re_your_actual_api_key_here
```

**Important Security Notes:**
- ✅ Never commit `.env` to version control (git)
- ✅ Never share your API key publicly
- ✅ Use environment variables in production

### Step 3: Test the Booking Form

1. **Fill out the booking form** on any vehicle page or landing page
2. **Click "Send Enquiry"**
3. **Check your inbox** at `manpreet.singh@karbizz.com`
4. **Verify email received** - Should arrive within 5-10 seconds

---

## 🔗 Integrate with Google Suite (Optional but Recommended)

To send emails FROM your Google Suite domain (e.g., `bookings@travelkarmaa.com` instead of `onboarding@resend.dev`):

### Step 1: Add Domain to Resend

1. Go to **Resend Dashboard** → **Domains**
2. Click **"Add Domain"**
3. Enter your domain: `travelkarmaa.com` (without www or subdomain)
4. Click **"Add"**

### Step 2: Configure DNS Records

Resend will provide you with DNS records. Add these to your domain's DNS settings (usually in your domain registrar or Google Domains):

**Required DNS Records:**

| Type | Name | Value | Priority |
|------|------|-------|----------|
| TXT | @ | `resend._domainkey.travelkarmaa.com` | - |
| MX | @ | `feedback-smtp.us-east-1.amazonses.com` | 10 |
| CNAME | `resend._domainkey` | [provided by Resend] | - |

**Where to add DNS records:**
- **Google Domains**: Go to DNS → Custom records
- **GoDaddy**: DNS Management → Add Record
- **Cloudflare**: DNS → Add Record
- **Namecheap**: Advanced DNS → Add New Record

### Step 3: Verify Domain

1. After adding DNS records, click **"Verify Domain"** in Resend
2. Verification usually takes 5-15 minutes (can take up to 48 hours)
3. You'll receive a confirmation email when verified

### Step 4: Update Email Sender

Once domain is verified, update `/api/send-booking-email.ts` line 269:

**Change from:**
```typescript
from: 'Travel Karmaa Bookings <onboarding@resend.dev>',
```

**Change to:**
```typescript
from: 'Travel Karmaa Bookings <bookings@travelkarmaa.com>',
```

---

## 🛡️ Why This Won't Go to Spam

Resend is built specifically for transactional emails and includes:

1. **✅ SPF/DKIM/DMARC Authentication** - Industry-standard email authentication
2. **✅ Dedicated IP reputation** - Clean sending infrastructure
3. **✅ Bounce/complaint handling** - Automatic list hygiene
4. **✅ Rate limiting** - Built-in spam prevention
5. **✅ HTML + Plain text versions** - Better deliverability
6. **✅ Professional templates** - Spam filters recognize legitimate emails
7. **✅ Reply-to header** - Enables direct customer replies

### Additional Tips to Avoid Spam:

- ✅ Use your own verified domain (see Google Suite integration above)
- ✅ Don't send too many emails too quickly (rate limiting already implemented)
- ✅ Keep email content professional and text-focused
- ✅ Include unsubscribe links if sending marketing emails (not needed for booking confirmations)
- ✅ Monitor Resend dashboard for bounce/spam complaint metrics

---

## 📊 Email Features

### What Customers See:

1. **Immediate feedback** - Toast notification: "Thank you for your enquiry!"
2. **Clear message** - "We have received your booking request and will contact you shortly."
3. **Form auto-clears** - Ready for next booking
4. **Error handling** - Clear instructions if something fails

### What You Receive:

A beautifully formatted HTML email with:

- 📧 **Customer contact details** (clickable email/phone links)
- 🚗 **Vehicle and duty type**
- 📅 **Travel dates** (formatted in Indian date format)
- 📍 **City and number of travelers**
- 📝 **Additional requirements** (if provided)
- ✅ **Timestamp** of when enquiry was submitted
- 🎨 **Professional Travel Karmaa branding**
- 📞 **Quick action buttons** - Reply or Call customer directly

---

## 🔧 Technical Details

### API Endpoint: `/api/send-booking-email.ts`

**Features:**
- Rate limiting: 5 requests per minute per IP
- Email validation using regex
- Phone validation (10+ digits)
- Professional HTML email template
- Plain text fallback
- Error handling and logging
- Success/error responses

### Form Component: `/components/VehicleBookingForm.tsx`

**Features:**
- Real-time form validation
- Loading states during submission
- Success/error toast notifications
- Auto-reset after submission
- Disabled state while submitting
- Responsive design
- All required fields marked

---

## 📈 Pricing (Resend Free Tier)

- ✅ **100 emails per day**
- ✅ **3,000 emails per month**
- ✅ **All features included**
- ✅ **No credit card required**

For more emails, upgrade to paid plan ($20/month for 50,000 emails).

---

## 🧪 Testing Checklist

- [ ] API key added to `.env` file
- [ ] Form submits successfully
- [ ] Success toast notification appears
- [ ] Form resets after submission
- [ ] Email received at manpreet.singh@karbizz.com
- [ ] Email not in spam folder
- [ ] Reply-to works (reply goes to customer)
- [ ] Phone links are clickable
- [ ] Email looks professional on mobile
- [ ] Error handling works (try invalid email)

---

## 🆘 Troubleshooting

### Email not arriving?

1. **Check Resend Dashboard**: https://resend.com/emails
   - See if email was sent successfully
   - Check for errors or bounces

2. **Check spam folder**: Sometimes first email goes to spam
   - Mark as "Not Spam" to train Google

3. **Verify API key**: Make sure it's correct in `.env` file

4. **Check console**: Browser console (F12) may show errors

### Form not submitting?

1. **Open browser console**: Press F12 → Console tab
2. **Check network tab**: See if API request is being made
3. **Verify all fields**: Make sure all required fields are filled
4. **Check date validation**: Start date must be before end date

### "Rate limit exceeded" error?

- Wait 1 minute and try again
- This prevents spam/abuse
- Limit: 5 requests per minute per IP

### Email goes to spam?

1. **Verify your domain** (see Google Suite integration above)
2. **Check email content** - Avoid spammy words
3. **Ask recipient to whitelist** `@resend.dev` or your domain
4. **Monitor Resend metrics** - Check spam complaint rate

---

## 📞 Support

If you encounter any issues:

1. **Resend Support**: https://resend.com/support
2. **Documentation**: https://resend.com/docs
3. **API Status**: https://resend.com/status

---

## 🎉 You're All Set!

Your booking form is now fully functional with real-time email notifications that integrate seamlessly with Google Suite and won't land in spam. 

**Test it now**: Fill out a booking form and check your email! 📧

---

## 📝 Quick Reference

**Important Files:**
- `/api/send-booking-email.ts` - Email sending API
- `/components/VehicleBookingForm.tsx` - Booking form component
- `/.env` - Environment variables (API key)

**Important Links:**
- Resend Dashboard: https://resend.com
- Email Analytics: https://resend.com/emails
- API Keys: https://resend.com/api-keys
- Domain Setup: https://resend.com/domains

**Email Recipient:**
- manpreet.singh@karbizz.com

**Free Tier Limits:**
- 100 emails/day
- 3,000 emails/month

---

Made with ❤️ for Travel Karmaa
