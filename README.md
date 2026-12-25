# Omkar Jagtap — Portfolio

🌐 **Live site:** [my-portfolio-mu-seven-89.vercel.app](https://my-portfolio-mu-seven-89.vercel.app)

A personal portfolio website showcasing my work, background, and technical interests. It is built with Next.js and deployed on Vercel.

## What's inside

- **Introduction and about:** profile, background, and a downloadable resume.
- **Experience:** professional roles and project contributions.
- **Projects:** selected work, including web, Android, and game-development projects.
- **Skills:** programming languages, frameworks, databases, tools, and AI platforms.
- **Certifications:** training and professional credentials.
- **Contact:** a form that sends messages through a server-side email endpoint.
- **Analytics:** page-view tracking through Vercel Web Analytics.
- **Interface:** responsive layout, light/dark themes, carousels, and custom interactions.

## Tech stack

- Next.js 15 with React 18 and TypeScript
- Tailwind CSS, Radix UI, and Lucide icons
- Nodemailer for the contact form's Gmail transport
- Genkit and Google AI packages for AI development
- Vercel Web Analytics
- Vercel for deployment

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:9002](http://localhost:9002).

### Environment variables

Create a local `.env.local` file if you need the email or AI features:

```env
EMAIL_USER=your-sending-gmail-address
EMAIL_PASS=your-gmail-app-password
GEMINI_API_KEY=your-google-ai-api-key
```

`EMAIL_PASS` must be a Gmail App Password for the same account set in `EMAIL_USER`. In Vercel, configure these values under the project's Environment Variables settings and redeploy. Never commit real credentials, API keys, or `.env` files.

## Build and type-check

```bash
npm run typecheck
npm run build
```

## Deploy

The production site is hosted on Vercel:

**[Open the live portfolio](https://my-portfolio-mu-seven-89.vercel.app)**

For a Vercel deployment, set the required environment variables in the Vercel project. Do not put secret values in this README or in GitHub.

## License

The original source code in this repository is licensed under the [MIT License](./LICENSE).

Personal photographs, the resume, and third-party assets or trademarks are excluded from that license unless a separate license or permission says otherwise. Check that you have the right to publish any personal or third-party materials before redistributing them.
