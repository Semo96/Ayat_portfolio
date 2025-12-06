# Contact Form Setup Instructions

The contact form is now configured to work with Web3Forms, a free email service that doesn't require a backend server.

## Setup Steps:

### 1. Get Your Free Web3Forms Access Key

1. Go to [https://web3forms.com](https://web3forms.com)
2. Click "Get Started" or "Create Access Key"
3. Enter your email address (this is where you'll receive contact form submissions)
4. Verify your email
5. Copy your Access Key

### 2. Add Your Access Key to the API

1. Open `src/pages/api/contact.ts`
2. Find this line:
   ```typescript
   const web3formsKey = 'YOUR_WEB3FORMS_ACCESS_KEY';
   ```
3. Replace `'YOUR_WEB3FORMS_ACCESS_KEY'` with your actual access key
4. Save the file

### 3. Test the Contact Form

1. Run your development server: `npm run dev`
2. Navigate to the Contact section
3. Fill out the form and submit
4. Check your email inbox for the message

## Alternative: Environment Variables (Recommended for Production)

For better security, use environment variables:

1. Create a `.env` file in your project root:
   ```
   WEB3FORMS_ACCESS_KEY=your_actual_key_here
   ```

2. Update `src/pages/api/contact.ts`:
   ```typescript
   const web3formsKey = import.meta.env.WEB3FORMS_ACCESS_KEY;
   ```

3. For production (Netlify, Vercel, etc.), add the environment variable in your hosting platform's settings

## Features:

- ✅ No backend server required
- ✅ Free for up to 250 submissions/month
- ✅ Spam protection included
- ✅ Email notifications
- ✅ Auto-reply support
- ✅ File upload support (if needed)

## Troubleshooting:

If emails aren't being sent:
1. Check that your access key is correct
2. Verify your email in Web3Forms dashboard
3. Check browser console for errors
4. Ensure all form fields have proper `name` attributes

## Contact Form Fields:

- Name (required)
- Email (required, validated)
- Subject (required)
- Message (required)

All fields are validated before submission.
