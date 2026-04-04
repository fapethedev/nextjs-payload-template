import {CollectionConfig, slugField } from "payload";

import {admins} from "@/backoffice/access/admins";


export const PushSubscription: CollectionConfig = {
    slug: "push-subscriptions",
    access: {
        create: admins,
        delete: admins,
        read: admins,
        update: admins,
        readVersions: admins
    },
    admin: {
        useAsTitle: "endpoint",
        group: "Marketing & Communications",
        description: "Les enrégistrements des abonnements aux notifications des utilisateurs.",
        defaultColumns: ["slug", "endpoint"],
        listSearchableFields: ["endpoint"],
    },
    fields: [
        {
            name: "endpoint",
            type: "text",
            required: true,
        },
        {
            name: "keys",
            type: "group",
            fields: [
                {
                    name: "auth",
                    type: "text",
                    required: true,
                },
                {
                    name: "p256dh",
                    type: "text",
                    required: true,
                }
            ],
            required: false,
        },
        {
            name: "expirationTime",
            type: "number",
            required: false,
        },
      slugField(),
    ],
    orderable: true,
    versions: {
        drafts: {
            autosave: {
                interval: 5000,
            },
            schedulePublish: true,
        },
        maxPerDoc: 50,
    },
}
