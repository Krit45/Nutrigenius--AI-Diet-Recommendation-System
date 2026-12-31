# Security, Privacy, and Responsible Data Handling

## 1. Principles
- Data minimization.
- Purpose limitation.
- User control.
- Secure defaults.
- Transparency.
- Least privilege.
- Privacy by design.

## 2. Authentication
- Hash passwords with Argon2id or bcrypt using a current secure configuration.
- Use secure, HttpOnly, SameSite cookies where appropriate.
- Protect against CSRF when cookie-based authentication is used.
- Rotate refresh tokens and support revocation.
- Rate-limit login, password reset, and verification routes.
- Never log passwords, tokens, or API keys.

## 3. Authorization
- Derive user identity from the authenticated session.
- Enforce ownership on every private resource query.
- Admin permissions must be checked server-side.
- Separate content administration from access to private user records.
- Log privileged administrative actions.

## 4. Sensitive information
Dietary preferences, allergies, measurements, and progress records can be sensitive.
- Collect only fields needed for a clear feature.
- Make optional fields genuinely optional.
- Explain why information is requested.
- Restrict staff access.
- Encrypt transport with HTTPS.
- Use provider/database encryption at rest.
- Define retention and deletion procedures.

## 5. User rights and controls
Provide:
- Privacy notice.
- Consent controls where required.
- Data export.
- Account deletion.
- Preference editing.
- Notification opt-out.
- AI feature opt-out where feasible.

## 6. Upload security
- Validate MIME type and file extension.
- Enforce file size limits.
- Scan uploads where available.
- Strip image metadata when appropriate.
- Store files in private buckets and issue short-lived signed URLs.
- Do not execute uploaded files.

## 7. API security
- Validate all inputs.
- Use rate limits.
- Restrict CORS to known origins.
- Set security headers.
- Avoid mass assignment.
- Sanitize user-generated content.
- Protect against NoSQL injection.
- Use timeouts and bounded retries.
- Keep dependencies patched.

## 8. AI security
- Never send API keys or system secrets to the model.
- Minimize personal data in prompts.
- Treat user-uploaded content as untrusted.
- Do not allow model output to execute code or database queries.
- Validate model output against schemas and allowlists.
- Enforce dietary constraints in application code, not prompt text alone.
- Set token and cost limits.

## 9. Compliance
Have qualified legal/privacy counsel review applicable privacy, consumer, health-claim, food-labeling, and payment obligations for each launch market. Do not claim HIPAA, GDPR, or other certification unless the implementation and organization actually meet the applicable requirements.
