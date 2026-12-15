# Contact form delivery

The unit contact form posts from the browser to FormSubmit’s public AJAX endpoint. No API keys or secrets are stored in the client or the repository.

- Endpoint: `https://formsubmit.co/ajax/me@kavehrs.com`
- Method: `POST` with `Content-Type: application/json` and `Accept: application/json`
- Fields: `name`, `email`, `message`, plus FormSubmit helpers `_subject`, `_template=table`, `_captcha=false`
- Honeypot: hidden `_honey` input (FormSubmit discards filled honeypots)
- UI states: client-side validation, loading, success, error, and retry

## First activation

FormSubmit sends a one-time activation email to `me@kavehrs.com` on the first submission for a new recipient. The owner must confirm that email before later submissions are delivered.
