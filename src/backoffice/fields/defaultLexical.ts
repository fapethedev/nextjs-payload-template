import type { TextFieldSingleValidation } from "payload";

import {
  AlignFeature,
  BlockquoteFeature,
  BoldFeature,
  ChecklistFeature,
  IndentFeature,
  InlineCodeFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  type LinkFields,
  OrderedListFeature,
  ParagraphFeature,
  RelationshipFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  TextStateFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
} from "@payloadcms/richtext-lexical";


export const defaultLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    UnderlineFeature(),
    BoldFeature(),
    ItalicFeature(),
    BlockquoteFeature(),
    StrikethroughFeature(),
    SuperscriptFeature(),
    RelationshipFeature(),
    SubscriptFeature(),
    TextStateFeature({
      state: {
        underline: {
          solid: {
            label: "Solid",
            css: { "text-decoration": "underline", "text-underline-offset": "4px" },
          },
          "yellow-dashed": {
            label: "Yellow Dashed",
            css: {
              "text-decoration": "underline dashed",
              "text-decoration-color": "light-dark(#EAB308,yellow)",
              "text-underline-offset": "4px",
            },
          },
        },
      },
    }),
    AlignFeature(),
    IndentFeature(),
    InlineCodeFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    UploadFeature({
      collections: {
        uploads: {
          fields: [
            {
              name: "caption",
              type: "richText",
              editor: lexicalEditor(),
            },
          ],
        },
      },
    }),
    ChecklistFeature(),
    LinkFeature({
      enabledCollections: ["pages", "posts"],
      fields: ({ defaultFields }) => {
        const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
          return !("name" in field && field.name === "url");
        })

        return [
          ...defaultFieldsWithoutUrl,
          {
            name: "url",
            type: "text",
            admin: {
              condition: (_data, siblingData) => siblingData?.linkType !== "internal",
            },
            label: ({ t }) => t("fields:enterURL"),
            required: true,
            validate: ((value, options) => {
              if ((options?.siblingData as LinkFields)?.linkType === "internal") {
                return true // no validation needed, as no url should exist for internal links
              }
              return value ? true : "URL is required"
            }) as TextFieldSingleValidation,
          },
        ]
      },
    }),
  ],
})
