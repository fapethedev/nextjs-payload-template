import type { CollectionConfig } from "payload";

import { FixedToolbarFeature, InlineToolbarFeature, lexicalEditor, } from "@payloadcms/richtext-lexical";

import { user } from "@/backoffice/access/user";
import { anyone } from "@/backoffice/access/anyone";


export const Media: CollectionConfig = {
  slug: "media",
  folders: true,
  access: {
    create: user,
    delete: user,
    read: anyone,
    update: user,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      localized: true,
    },
    {
      name: "caption",
      label: {
        fr: "Légende",
        en: "Caption",
        es: "Subtítulo",
        de: "Untertitel",
      },
      type: "richText",
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    staticDir: "public/media",
    crop: true,
    adminThumbnail: "thumbnail",
    focalPoint: true,
    withMetadata: true,
    imageSizes: [
      {
        name: "thumbnail",
        width: 300,
      },
      {
        name: "square",
        width: 500,
        height: 500,
      },
      {
        name: "small",
        width: 600,
      },
      {
        name: "medium",
        width: 900,
      },
      {
        name: "large",
        width: 1400,
      },
      {
        name: "xlarge",
        width: 1920,
      },
      {
        name: "og",
        width: 1200,
        height: 630,
        crop: "center",
      },
    ],
  },
}
