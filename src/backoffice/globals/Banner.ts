import { GlobalConfig } from "payload";

import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateBannerChange } from "@/backoffice/globals/hooks/revalidateGlobals";

export const Banner: GlobalConfig = {
  slug: "banner",
  access: {
    update: admins,
    read: adminsOrPublished,
    readVersions: admins,
  },
  admin: {
    description: "Les informations importantes de l'en-tête de page",
  },
  label: {
    en: "Information Banner",
    fr: "Bannière d'Information",
  },
  fields: [
    {
      name: "informations",
      type: "array",
      admin: {
        description: "Les informations de la bannière d'information minimum deux.",
        initCollapsed: true,
        isSortable: true,
      },
      fields: [
        {
          name: "news",
          label: {
            en: "News",
            fr: "Nouvelles",
          },
          type: "text",
          required: true,
        },
        {
          name: "url",
          label: {
            en: "Link",
            fr: "Lien",
          },
          type: "text",
        },
      ],
      minRows: 2,
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateBannerChange]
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
