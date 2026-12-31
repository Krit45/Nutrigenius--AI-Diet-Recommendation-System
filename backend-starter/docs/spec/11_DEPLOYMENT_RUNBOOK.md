# Deployment Runbook

## 1. Environments
Maintain separate:
- Local development.
- Staging.
- Production.

Never use production user data in staging.

## 2. Suggested hosting
- Frontend: Vercel.
- Backend: Render, Railway, or equivalent Node.js host.
- Database: MongoDB Atlas.
- Images: Cloudinary or private object storage.
- Email: verified transactional email provider.
- AI: configured provider API.

## 3. Environment variables
Create `.env.example` with placeholders only:

```dotenv
NODE_ENV=development
PORT=4000
WEB_ORIGIN=http://localhost:5173
API_BASE_URL=http://localhost:4000

MONGODB_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
COOKIE_SECRET=

AI_PROVIDER=grok
AI_API_KEY=
AI_MODEL=

EMAIL_PROVIDER=
EMAIL_API_KEY=
EMAIL_FROM=

CLOUD_STORAGE_PROVIDER=
CLOUD_STORAGE_KEY=
CLOUD_STORAGE_SECRET=
CLOUD_STORAGE_BUCKET=

PAYMENT_PROVIDER=disabled
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

Use a secrets manager or hosting environment settings in production. Never commit `.env`.

## 4. Deployment steps
1. Create production database and restricted database user.
2. Configure network access and backups.
3. Set backend environment variables.
4. Deploy API.
5. Verify `/health` and `/ready`.
6. Run database migrations/index setup.
7. Configure frontend API base URL.
8. Deploy frontend.
9. Configure allowed origins and cookies.
10. Configure email domain and templates.
11. Configure AI provider and spending limits.
12. Run smoke tests.
13. Verify logs and alerts.
14. Enable public traffic gradually.

## 5. Operational requirements
- Daily automated backups or provider-equivalent policy.
- Restore test at planned intervals.
- Error monitoring.
- Uptime monitoring.
- AI usage/cost monitoring.
- Dependency update process.
- Incident response contact and procedure.

## 6. Rollback
- Keep previous frontend deployment available.
- Use backward-compatible database changes.
- Document rollback commands per host.
- Disable a failing AI or payment integration through feature flags.
- Never roll back in a way that exposes secrets or corrupts user records.
