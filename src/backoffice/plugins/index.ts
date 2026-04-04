import { Plugin } from "payload";

import * as Sentry from "@sentry/nextjs";

import { formBuilderPlugin } from "@payloadcms/plugin-form-builder";
import { nestedDocsPlugin } from "@payloadcms/plugin-nested-docs";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { sentryPlugin } from "@payloadcms/plugin-sentry";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { searchPlugin } from "@payloadcms/plugin-search";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { importExportPlugin } from "@payloadcms/plugin-import-export";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { GenerateDescription, GenerateImage, GenerateTitle, GenerateURL } from "@payloadcms/plugin-seo/types";
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from "@payloadcms/richtext-lexical";

import { beforeSyncWithSearch } from "@/backoffice/search/beforeSync";
import { searchFields } from "@/backoffice/search/fieldOverrides";
import { Page, Post } from "@/payload-types";
import { getServerSideURL } from "@/backoffice/utilities/getURL";
import { revalidateRedirects } from "@/backoffice/hooks/revalidateRedirects";
import { checkRole } from "@/backoffice/access/checkRole";

const generateTitle: GenerateTitle<Post | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Payload Website Template` : "Payload Website Template"
}

const generateURL: GenerateURL<Post | Page> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

const generateDescription: GenerateDescription<Page> = ({ doc }) => {
  return doc?.description ? doc.description : "";
}

const generateImage: GenerateImage<Page> = ({ doc }) => {
  return doc?.meta?.image ? doc.meta.image : "";
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ["pages", "posts"],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don"t resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ("name" in field && field.name === "from") {
            return {
              ...field,
              admin: {
                description: "You will need to rebuild the website when changing this field.",
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ["categories"],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  searchPlugin({
    collections: ["posts"],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
  sentryPlugin({Sentry}),
  seoPlugin({
    tabbedUI: true,
    uploadsCollection: "media",
    generateTitle,
    generateURL,
    generateDescription,
    generateImage,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ("name" in field && field.name === "confirmationMessage") {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ["h1", "h2", "h3", "h4"] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
  payloadCloudPlugin(),
  importExportPlugin({
    debug: true,

    // Global limits (0 = unlimited, which is the default)
    exportLimit: 10000,
    importLimit: 5000,

    // Override default export collection (e.g., add access control)
    // This will be used by all collections unless they further override the config
    overrideExportCollection: ({ collection }) => {
      collection.access = {
        ...collection.access,
        read: ({ req }) => checkRole(["admin"], req.user),
      }

      collection.admin = {
      ...collection.admin,
          group: "Data Management",
      }

      return collection;
    },
    overrideImportCollection: ({ collection }) => ({
      ...collection,
      admin: {
        ...collection.admin,
        group: "Data Management",
      },
    }),
    collections: [{ slug: "users" }, { slug: "pages" }, { slug : "posts"}],
  }),
  mcpPlugin({
    collections: {
      posts: {
        enabled: true,
      },
    },
    globals: {
      "site-settings": { enabled: { find: true, update: true } },
    },
  }),
]
