# Contact form email setup

The React contact form uses Web3Forms so it works on Netlify, GoDaddy, Vercel and other static hosts without Python or a custom backend.

## 1. Get a free access key

1. Open https://web3forms.com/
2. Enter `arbazmulla9619@gmail.com` as the receiving email.
3. Verify the email address.
4. Copy the access key Web3Forms gives you.

## 2. Configure local development

Create `.env` in the project root by copying `.env.example`:

```bash
cp .env.example .env
```

On Windows Command Prompt:

```bat
copy .env.example .env
```

Set your key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_real_access_key_here
```

Restart the development server after changing `.env`:

```bash
npm run dev
```

## 3. Netlify deployment

In **Site configuration → Environment variables**, create:

- Key: `VITE_WEB3FORMS_ACCESS_KEY`
- Value: your Web3Forms access key

Then redeploy the website.

## 4. GoDaddy or traditional hosting

Create the local `.env` file with your key, then build:

```bash
npm install
npm run build
```

Upload everything inside `dist/` to your hosting document root, usually `public_html/`.

## Important

Vite injects `VITE_` variables during the build. If the key changes, rebuild and redeploy. Never put an SMTP password, Gmail password or private server credential in React source code.
