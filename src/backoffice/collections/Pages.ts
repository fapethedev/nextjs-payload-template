import type { CollectionConfig } from "payload";

import { slugField } from "payload";

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from "@payloadcms/plugin-seo/fields";

import { generatePreviewPath } from "@/backoffice/utilities/generatePreviewPath";
import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateDelete, revalidatePage } from "@/backoffice/hooks/revalidatePage";
import { populatePublishedAt } from "@/backoffice/hooks/populatePublishedAt";
import { hero } from "@/backoffice/fields/hero"
import { Content } from "@/backoffice/blocks/ContentBlock"
import { CallToAction } from "@/backoffice/blocks/CallToActionBlock"
import { MediaBlock } from "@/backoffice/blocks/MediaBlock"
import { Archive } from "@/backoffice/blocks/ArchiveBlock"
import { FormBlock } from "@/backoffice/blocks/Form/config"

export const Pages: CollectionConfig<"pages"> = {
  slug: "pages",
  access: {
    create: admins,
    delete: admins,
    read: adminsOrPublished,
    update: admins,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ["title", "slug", "publishedAt", "updatedAt"],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: "pages",
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: "pages",
        req,
      }),
    useAsTitle: "title",
  },
  fields: [
    {
      name: "title",
      label: {
        fr: "Titre",
        en: "Title",
        es: "Título",
        de: "Titel",
      },
      type: "text",
      required: true,
      localized: true,
    },
    {
      type: "tabs",
      tabs: [
        {
          fields: [hero],
          label: "Hero",
        },
        {
          fields: [
            {
              name: "layout",
              type: "blocks",
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: "Content",
        },
        {
          name: "meta",
          label: "SEO",
          fields: [
            OverviewField({
              titlePath: "meta.title",
              descriptionPath: "meta.description",
              imagePath: "meta.image",
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: "media",
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: "meta.title",
              descriptionPath: "meta.description",
            }),
          ],
        },
      ],
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 5000,
      },
      localizeStatus: true,
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
