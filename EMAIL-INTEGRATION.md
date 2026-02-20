# Email Integration Guide - "What Fits Inside?" Calculator

## Current Status
✅ Calculator is fully functional (collects email + calculates size)
⚠️ Email sending is simulated (shows alert, logs to console)

## Production Integration Options

### Option 1: SendGrid (Recommended)
**Free tier: 100 emails/day**

1. Sign up at sendgrid.com
2. Get API key
3. Add to backend (Node.js example):

```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.post('/api/send-quote', async (req, res) => {
    const { email, size, price, items } = req.body;
    
    const msg = {
        to: email,
        from: 'info@shipcontainersusa.com',
        subject: 'Your Container Size Recommendation',
        html: `
            <h2>Your Perfect Container: ${size}</h2>
            <p><strong>Price:</strong> $${price}</p>
            <p><strong>Items:</strong></p>
            <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
            <p>Call (954) 480-7021 to order!</p>
        `
    };
    
    await sgMail.send(msg);
    res.json({ success: true });
});
```

### Option 2: Mailchimp
**Free tier: 500 contacts**

- Captures lead directly to Mailchimp audience
- Automated email sequence triggers
- Good for drip campaigns

### Option 3: Simple PHP (No signup required)
```php
<?php
$to = $_POST['email'];
$subject = 'Your Container Quote';
$message = 'Your recommended size: ' . $_POST['size'];
mail($to, $subject, $message);
?>
```

## Automated Follow-Up Sequence

### Email 1 (Immediate): Quote Confirmation
- Subject: "Your Container Size Recommendation"
- Content: Size, price, items list, call-to-action

### Email 2 (Day 2): Storage Tips
- Subject: "3 Tips for Maximizing Your Container Space"
- Content: Organization ideas, moisture prevention, access tips

### Email 3 (Day 5): Social Proof
- Subject: "See How Others Are Using Their Containers"
- Content: Customer photos, testimonials, use cases

### Email 4 (Day 7): Discount/Urgency
- Subject: "Still Planning? Here's $200 Off This Week"
- Content: Limited time offer, easy financing, schedule delivery

### Email 5 (Day 14): Final Follow-Up
- Subject: "Any Questions About Your Container?"
- Content: FAQ, phone number, personal assistance offer

## Lead Tracking
Every calculator submission should log:
- Email address
- Recommended size
- Items selected
- Date/time
- Source (organic, ad, social)

Store in:
- Google Sheet (simple)
- Airtable (better)
- Full CRM (NationwideCRM or HubSpot)

## Conversion Tracking
- Track which calculator leads convert to sales
- Calculate ROI on marketing spend
- A/B test different follow-up sequences

## Next Steps
1. Choose email service (SendGrid recommended)
2. Set up 5-email automation sequence
3. Connect calculator to send real emails
4. Track conversions in spreadsheet/CRM
