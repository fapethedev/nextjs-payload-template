import {Access} from "payload";

import {checkRole} from "@/backoffice/access/checkRole";
import { User } from "@/payload-types"

export const userOrPublished: Access = ({req: {user}}) => {
    if (user) {
        return checkRole(["user"], user as User);
    }

    return {
        _status: {
            equals: 'published',
        },
    }
}
