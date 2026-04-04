import {FieldAccess} from "payload";

import {checkRole} from "@/backoffice/access/checkRole";
import {User} from "@/payload-types";

export const adminsAndUser: FieldAccess = ({ req: { user }, id }) => {
    if (user) {
        if (checkRole(['admin'], (user as User))) {
            return true;
        }

        return user.id === id;
    }

    return false;
}


