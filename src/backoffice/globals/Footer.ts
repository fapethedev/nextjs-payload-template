import { GlobalConfig } from "payload";

import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateFooterChange } from "@/backoffice/globals/hooks/revalidateGlobals";

export const Footer: GlobalConfig = {
  slug: "footer",
  access: {
    update: admins,
    read: adminsOrPublished,
    readVersions: admins,
  },
  admin: {
    description: "Les informations du bas de page",
  },
  label: {
    en: "Footer",
    fr: "Pied de Page",
  },
  fields: [
    {
      name: "campus",
      type: "array",
      admin: {
        initCollapsed: true,
        isSortable: true,
      },
      fields: [
        {
          name: "title",
          label: {
            en: "Title",
            fr: "Titre",
          },
          type: "text",
          required: true,
          unique: true,
          index: true,
        },
        {
          name: "address",
          type: "text",
          required: true,
        },
        {
          name: "tel",
          label: {
            en: "Phone",
            fr: "Téléphone",
          },
          type: "text",
          required: true,
        },
        {
          name: "email",
          type: "email",
          required: true,
        },
      ],
      minRows: 1,
      required: true
    },
    {
      name: "links",
      label: {
        en: "Quick Links",
        fr: "Liens Rapides",
      },
      type: "array",
      admin: {
        initCollapsed: true,
        isSortable: true,
      },
      fields: [
        {
          name: "title",
          label: {
            en: "Title",
            fr: "Titre",
          },
          type: "text",
          required: true,
          unique: true,
          index: true,
        },
        {
          name: "href",
          label: {
            en: "Link",
            fr: "Line",
          },
          type: "text",
          required: true,
        },
      ],
      minRows: 1,
      required: true
    },
    {
      name: "partners",
      label: {
        en: "Partners Logo",
        fr: "Logo des Partenaires",
      },
      type: "array",
      admin: {
        initCollapsed: true,
        isSortable: true,
      },
      fields: [
        {
          name: "name",
          label: {
            en: "Name",
            fr: "Nom",
          },
          type: "text",
          required: true,
          unique: true,
          index: true,
        },
        {
          name: "src",
          label: "Logo",
          type: "upload",
          relationTo: "media",
          required: true,
        },
      ],
      minRows: 1,
      required: true
    },
  ],
  hooks: {
    afterChange: [revalidateFooterChange]
  },
  versions: {
    drafts: {
      autosave: {
        interval: 5000,
      },
      localizeStatus: true,
      schedulePublish: true,
    },
  },
};
