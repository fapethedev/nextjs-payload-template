import type { CollectionConfig } from "payload";

import { slugField } from "payload";

import { admins } from "@/backoffice/access/admins";
import { anyone } from "@/backoffice/access/anyone";

export const Categories: CollectionConfig = {
  slug: "categories",
  access: {
    create: admins,
    delete: admins,
    read: anyone,
    update: admins,
  },
  admin: {
    useAsTitle: "title",
  },
  labels: {
    singular: {
      en: "Category",
      fr: "Catégorie",
      es: "Categoría",
      de: "Kategorie"
    },
    plural: {
      en: "Categories",
      fr: "Catégories",
      es: "Categorías",
      de: "Kategorien"
    },
  },
  defaultSort: "title",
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
    slugField({
      position: undefined,
    }),
  ],
  orderable: true,
  versions: {
    drafts: {
      localizeStatus: true,
      schedulePublish: true,
    },
  },
}
