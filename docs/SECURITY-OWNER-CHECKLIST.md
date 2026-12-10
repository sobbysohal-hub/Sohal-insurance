# Website security owner checklist

- Choose the hosting platform's header configuration (`vercel.json`, `public/_headers`, or `public/.htaccess`) and verify the deployed response headers after each hosting change.
- Keep repository access limited to trusted contributors and enable multi-factor authentication on GitHub and hosting accounts.
- Review Dependabot alerts and the scheduled security workflow; investigate failures instead of bypassing them.
- Before release, run `npm ci --ignore-scripts`, `npm audit --audit-level=high`, `npm run lint`, and `npm run build`.
- Check that page load makes no request to Google Maps, and verify that the directions links open Google only after a visitor clicks them.
- If a suspected exposure or account compromise occurs, restrict access, preserve relevant records, rotate affected credentials, and get qualified incident-response advice.
