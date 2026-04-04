declare global {
    namespace NodeJS {
        interface ProcessEnv {
            PAYLOAD_SECRET: string
            CRON_SECRET: string
            DATABASE_URI: string
            NEXT_PUBLIC_SERVER_URL: string
            VERCEL_PROJECT_PRODUCTION_URL: string
            NEXT_PUBLIC_SENTRY_DSN: string
            NEXT_PUBLIC_API_TOKEN: string
            SENTRY_AUTH_TOKEN: string
            SENTRY_SUPPRESS_TURBOPACK_WARNING: string
            WEB_PUSH_EMAIL: string
            WEB_PUSH_PRIVATE_KEY: string
            NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY: string
            COOKIE_DOMAIN: string
            SMTP_HOST: string
            SMTP_PORT: number
            SMTP_USER: string
            SMTP_PASS: string
            NEXT_PUBLIC_GOOGLE_ANALYTICS_ID: string
            NEXT_PUBLIC_LINKEDIN_PARTNER_ID: string
            NEXT_PUBLIC_FACEBOOK_PIXEL_ID: string
        }
    }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {}
