import {Access} from "payload";

import {checkRole} from "@/backoffice/access/checkRole";
import { User } from "@/payload-types"

export const adminsOrPublished: Access = ({req: {user}}) => {
    if (user) {
        return checkRole(["admin"], user as User);
    }

    return {
        _status: {
            equals: 'published',
        },
    }
}
