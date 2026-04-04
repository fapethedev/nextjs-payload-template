import path from "path";
import {buildConfig, PayloadRequest } from "payload";
import {fileURLToPath} from "url";
import sharp from "sharp";
import nodemailer from "nodemailer"

// storage-adapter-import-placeholder
import {postgresAdapter} from "@payloadcms/db-postgres";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import {fr} from "@payloadcms/translations/languages/fr";
import {en} from "@payloadcms/translations/languages/en";
import {es} from "@payloadcms/translations/languages/es";
import {de} from "@payloadcms/translations/languages/de";

import {plugins} from "@/backoffice/plugins";
import {defaultLexical} from "@/backoffice/fields/defaultLexical";
import {getServerSideURL} from "@/backoffice/utilities/getURL";
import {collections} from "@/backoffice/collections";
import {globals} from "@/backoffice/globals";
import {blocks} from "@/backoffice/blocks";
import { Users } from "@/backoffice/collections/Users";


const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);


export default buildConfig({
  experimental: {
    localizeStatus: true,
  },
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
    admin: {
      meta: {
        titleSuffix: " | YOUR-APP-NAME",
        applicationName: "YOUR-APP-NAME",
        // icons: "/logos/logo.png" YOUR-APP-LOGO
      },
      // components: {
      //   afterLogin: [
      //     "@/components/ui/custom/install-section" For PWA
      //   ],
      //   graphics: {
      //     Icon: "@/components/pcms/payload-icon", YOUR-APP-ICON as component for admin dashboard
      //     Logo: "@/components/pcms/payload-logo", YOUR-APP-LOGO as component for admin login page
      //   }
      // },
      user: Users.slug,
      importMap: {
        baseDir: path.resolve(dirname),
      },
      livePreview: {
        breakpoints: [
          {
            label: "Mobile",
            name: "mobile",
            width: 375,
            height: 667,
          },
          {
            label: "Tablet",
            name: "tablet",
            width: 768,
            height: 1024,
          },
          {
            label: "Desktop",
            name: "desktop",
            width: 1440,
            height: 900,
          },
        ],
      },
    },
    i18n: {
        fallbackLanguage: "en",
        supportedLanguages: { fr, en, es, de },
    },
    localization: {
      locales: [
        {
          label:  "English",
          code: "en",
        },
        {
          label: "Français",
          code: "fr",
        },
        {
          label:  "Deutsch",
          code: "de",
        },
        {
          label:  "Español",
          code: "es",
        },
      ],
      defaultLocale: "en",
      defaultLocalePublishOption: "active",
      fallback: true
    },
    blocks: blocks,
    collections: collections,
    globals: globals,
    cors: [getServerSideURL()].filter(Boolean),
    csrf: [getServerSideURL()].filter(Boolean),
    editor: defaultLexical,
    email: nodemailerAdapter({
      defaultFromAddress: '',
      defaultFromName: '',
      transport: nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: true,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      }),
    }),
    secret: process.env.PAYLOAD_SECRET || '',
    typescript: {
      outputFile: path.resolve(dirname, "payload-types.ts"),
    },
    db: postgresAdapter({
      idType: "uuid",
      pool: {
        connectionString: process.env.DATABASE_URI || '',
        max: 10,
        ssl : {
          rejectUnauthorized: false,
          ca: "HARDCODE CERIFICATE OR USE ENV"
        }
      },
    }),
    sharp,
    plugins: plugins,
    jobs: {
      access: {
        run: ({ req }: { req: PayloadRequest }): boolean => {
          // Allow logged in users to execute this endpoint (default)
          if (req.user) return true;

          const secret = process.env.CRON_SECRET
          if (!secret) return false;

          // If there is no logged in user, then check
          // for the Vercel Cron secret to be present as an
          // Authorization header:
          const authHeader = req.headers.get("authorization");
          return authHeader === `Bearer ${secret}`;
        },
      },
      autoRun: [
        {
          cron: '*/5 * * * *', // Check every 5 minutes
          queue: 'default',
        },
      ],
      tasks: [],
    },
});
