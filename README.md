# LegalEase

[Open LegalEase](https://smart-sphere-six.vercel.app) · React, Vite and Tailwind CSS

Compare a fictional clause with a plain-language rewrite on the public screen. This example runs locally and creates no user session.

## Running locally

Use Node 22 or newer. Run `npm ci`, `npm run dev` and `npm run build`. With no API configured the app runs in public preview mode.

## Connecting a backend

Set `VITE_LEGALEASE_API_URL` to your trusted HTTPS service base or `/api` with an actual same-origin API. The repository provides the frontend. Keep provider keys server-side.

| POST endpoint | JSON input | Successful JSON output |
| --- | --- | --- |
| /auth/login | email, password | token |
| /auth/register | name, email, password | token |
| /ai/chat | message | reply |
| /ai/simplify | text | simplified |

The server must validate the bearer token for every protected request. The route guard is a UI convenience. Only plain text and TXT input are supported. Test with fictional text and a staging account before enabling uploads. Failed requests must leave the form usable and must never create a session or generate sample advice.
