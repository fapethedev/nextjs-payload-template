import { GlobalConfig } from "payload";

import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateNavigationChange } from "@/backoffice/globals/hooks/revalidateGlobals";

export const Header: GlobalConfig = {
  slug: "header",
  access: {
    update: admins,
    read: adminsOrPublished,
    readVersions: admins,
  },
  admin: {
    description: "Les liens et les sous liens de la bar de navigation du site",
  },
  label: "Header",
  fields: [
    {
      name: "items",
      type: "array",
      admin: {
        initCollapsed: true,
        isSortable: true,
      },
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
          unique: true,
          index: true,
        },
        {
          name: "href",
          type: "text",
          required: true,
        },
        {
          name: "subNavigation",
          type: "array",
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "href",
              type: "text",
              required: true,
            },
            {
              name: "descriptipn",
              type: "text",
            },
          ],
        }
      ],
      minRows: 1,
      required: true
    },
  ],
  hooks: {
    afterChange: [revalidateNavigationChange]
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
