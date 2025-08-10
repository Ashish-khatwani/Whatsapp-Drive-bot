# WhatsApp → Google Drive Bot

This n8n automation allows you to control your Google Drive via WhatsApp commands sent through Twilio's WhatsApp Sandbox.  
You can:
- List files in a folder
- Move a file from one folder to another
- Summarise file content using an LLM (optional)

---

## **Setup Instructions**

### 1. Prerequisites
- Node.js & npm
- n8n installed locally or on a server
- Twilio account
- Google Cloud project with Drive API enabled

---

### 2. Setup Twilio WhatsApp Sandbox
1. Log in to Twilio console → Messaging → Try It Out → WhatsApp Sandbox.
2. Note the **Sandbox number** (`whatsapp:+14155238886`).
3. Join the sandbox by sending the join code from your phone to the sandbox number.
4. Create a Twilio API Key & Token in **Account → API Keys**.

---

### 3. Setup Google Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Enable the **Google Drive API**.
3. Create OAuth credentials (`Desktop App`).
4. Obtain:
   - `Client ID`
   - `Client Secret`
5. Generate a **refresh token** via the OAuth playground or helper script.

---

### 4. Configure Environment Variables
Rename `.env.sample` → `.env` and fill in:
```bash
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

GOOGLE_DRIVE_CLIENT_ID=...
GOOGLE_DRIVE_CLIENT_SECRET=...
GOOGLE_DRIVE_REDIRECT_URI=urn:ietf:wg:oauth:2.0:oob
GOOGLE_DRIVE_REFRESH_TOKEN=...
