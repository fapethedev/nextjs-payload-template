import type {GlobalAfterChangeHook} from "payload";

import {revalidateTag} from "next/cache";


export const revalidateNavigationChange: GlobalAfterChangeHook = ({doc, req: {payload, context}}) => {
    if (!context.disableRevalidate) {
        payload.logger.info(`Revalidating header`);

        revalidateTag("global_header", "max");
    }

    return doc;
}


export const revalidateFooterChange: GlobalAfterChangeHook = ({doc, req: {payload, context}}) => {
    if (!context.disableRevalidate) {
        payload.logger.info(`Revalidating footer`);

        revalidateTag("global_footer", "max");
    }

    return doc;
}


export const revalidateBannerChange: GlobalAfterChangeHook = ({doc, req: {payload, context}}) => {
    if (!context.disableRevalidate) {
        payload.logger.info(`Revalidating banner`);

        revalidateTag("global_banner", "max");
    }

    return doc;
}

