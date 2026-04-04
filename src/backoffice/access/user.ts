import {checkRole} from "@/backoffice/access/checkRole";

/*
 Don't use type Access because the same lambda work for both but
 Type Access is not assignable to type FieldAccess<any, any>
 Type AccessResult | Promise<AccessResult> is not assignable to type boolean | Promise<boolean>
*/

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export const user = ({ req: { user } }) => checkRole(["user"], user);
