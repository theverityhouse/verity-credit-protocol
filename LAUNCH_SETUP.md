# VERITY Launch Setup

## 1. Customer offers

- Individual Access — $297 — one private account
- Two-Person Access — $497 — two private accounts
- Three-Person Access — $697 — three private accounts

Each account has separate authentication, Protocol progress, and Operating Manual. Bundle members cannot see one another’s data.

## 2. Supabase

1. Create a production Supabase project.
2. Run `supabase/migrations/001_launch_accounts.sql` and `002_bundle_upgrades.sql` in the SQL editor, in that order.
3. Copy the project URL, publishable/anon key, and service-role key into Vercel.
4. Set the production Site URL and `/auth/callback` redirect URL in Supabase Auth.
5. Configure custom SMTP through Resend or another production email provider.
6. Customize the magic-link email to use the VERITY wordmark and restrained editorial copy.

Never expose `SUPABASE_SERVICE_ROLE_KEY` or `STAN_PROVISIONING_SECRET` as public variables.

## 3. Vercel variables

Add every variable from `.env.example`. Generate `STAN_PROVISIONING_SECRET` as a long random value. Redeploy after saving variables.

## 4. Stan products

Create separate Stan products for Individual, Two-Person, and Three-Person Access. Their purchase confirmation should direct the buyer to the VERITY production URL and tell them to use the email from checkout.

Add the Two-Person and Three-Person Stan checkout URLs to `NEXT_PUBLIC_STAN_TWO_PERSON_URL` and `NEXT_PUBLIC_STAN_THREE_PERSON_URL`. These links appear in the purchaser’s Account Admin page as upgrade options.

## 5. Zapier provisioning

Create one Zap for each offer:

1. Trigger: Stan — New Customer.
2. Filter: the purchased product matches the correct VERITY offer.
3. Action: Webhooks by Zapier — POST.
4. URL: `https://YOUR-VERITY-DOMAIN.com/api/stan/provision`
5. Header: `Authorization: Bearer YOUR_STAN_PROVISIONING_SECRET`
6. JSON body:

```json
{
  "email": "CUSTOMER_EMAIL_FROM_STAN",
  "orderId": "UNIQUE_STAN_ORDER_ID",
  "product": "VERITY Credit Protocol",
  "license": "individual"
}
```

Use `"household"` for the Two-Person offer and `"family"` for the Three-Person offer. The purchaser becomes the account admin and assigns the additional private email addresses from **Manage Access** inside VERITY.

An upgrade purchase must send the same checkout email used for the original purchase. VERITY will expand the existing plan, preserve all saved work, and open the added account spots.

## 6. Required live test

Use a 100% discount code to complete a real purchase. Confirm:

- Zapier provisions access only for the correct product.
- An unpurchased email is rejected.
- The purchaser receives and uses a magic link.
- Progress survives sign-out and a second device.
- Household owners can assign exactly one additional account.
- Bundle members cannot view each other’s answers.
- Reset removes Protocol data but not paid access.
- The Operating Manual prints cleanly and includes all disclaimers.
