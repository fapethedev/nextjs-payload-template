import type { CollectionConfig } from "payload"

import { adminsAndUser } from "@/backoffice/access/adminsAndUser";
import { admins } from "@/backoffice/access/admins";
import { user } from "@/backoffice/access/user";
import { protectRoles } from "@/backoffice/hooks/protectRoles";


export const Users: CollectionConfig = {
  slug: "users",
  access: {
    read: adminsAndUser,
    create: admins,
    update: adminsAndUser,
    delete: admins,
    unlock: admins,
    admin: user,
  },
  auth: {
    tokenExpiration: 28800,
    maxLoginAttempts: 5,
    lockTime: 1800 * 1000,
    cookies: {
      sameSite: "None",
      secure: true,
      domain: process.env.COOKIE_DOMAIN,
    },
  },
  admin: {
    defaultColumns: ["name", "email"],
    useAsTitle: "email",
  },
  labels: {
    singular: {
      en: "User",
      fr: "Utilisateur",
      es: "Usuario",
      de: "Benutzer",
    },
    plural: {
      en: "Users",
      fr: "Utilisateurs",
      es: "Usuarios",
      de: "Benutzer",
    },
  },
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      access: {
        read: adminsAndUser,
        update: admins,
      },
    },
    {
      name: "lastName",
      label: {
        fr: "Nom",
        en: "Last Name",
        es: "Nombre",
        de: "Name",
      },
      type: "text",
    },
    {
      name: "firstName",
      label: {
        fr: "Prénoms",
        en: "First Name",
        es: "Nombres de pila",
        de: "Vornamen"
      },
      type: "text",
    },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      saveToJWT: true,
      access: {
        read: admins,
        update: admins,
        create: admins,
      },
      hooks: {
        beforeChange: [protectRoles],
      },
      options: [
        {
          label: {
            fr: "Administrateur",
            en: "Admin",
            es: "Administrador",
            de: "Administrator",
          },
          value: "admin",
        },
        {
          label: {
            fr: "Utilisateur",
            en: "User",
            es: "Usuario",
            de: "Benutzer",
          },
          value: "user",
        },
      ],
    },
    {
      name: "name",
      type: "text",
      label: {
        fr: "Nom Complet",
        en: "Full Name",
        es: "Nombre completo",
        de: "Vollständiger Name",
      },
      virtual: true,
      admin: {
        readOnly: true,
      },
      hooks: {
        afterRead: [
          ({siblingData}) => {
            const fn = siblingData.firstName || "";
            const ln = siblingData.lastName || "";
            return `${fn} ${ln}`.trim();
          },
        ],
      },
    },
  ],
  hooks: {
    afterChange: [
      async ({doc, data, operation, req}) => {
        if (operation !== "create") {
          return doc;
        }

        const email = (data as any).email;
        const password = (data as any).password;

        if (!email || !password) {
          return doc;
        }

        try {
          const { token, user } = await req.payload.login({
            collection: "users",
            data: { email, password },
            req,
          });

          return {
            ...doc,
            token,
            user,
          };
        } catch (err: any) {
          console.error("loginAfterCreate error during payload.login:", err);

          return doc;
        }
      }
    ],
  },
  timestamps: true,
}
