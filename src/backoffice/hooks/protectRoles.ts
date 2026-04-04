import { FieldHook } from "payload";

import {User} from "@/payload-types";

// ensure there is always a `user` role
// do not let non-admins change roles
export const protectRoles: FieldHook<{ id: string } & User> = ({ data, req }) => {
    const isAdmin = (req.user as User)?.roles?.includes("admin");

    if (!isAdmin) {
        return ["user"];
    }

    const userRoles = new Set(data?.roles || []);

    userRoles.add("user");

    return [...userRoles];
}
