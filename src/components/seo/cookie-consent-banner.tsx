"use client";

import CookieConsent from "react-cookie-consent";
import {motion} from "motion/react";

import {trackingConfig} from "@/lib/tracking/config.tracking";
import {grantConsentForEverything} from "@/lib/tracking/utils.tracking";
import {cn} from "@/lib/utils";
import {buttonVariants} from "@/components/ui/button";
// import your normal font here
import SavePreferenceButton from "@/components/seo/save-preference-button";

export default function CookieConsentBanner() {
    return (
        <motion.div
            initial={{y: "100vh", opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 1, ease: "easeInOut"}}
            className="fixed inset-x-0 bottom-0 z-10"
        >
            <CookieConsent
                disableStyles
                cookieSecurity
                cookieName={trackingConfig.cookieBannerCookieName}
                buttonText="Accepter"
                onAccept={grantConsentForEverything}
                flipButtons
                enableDeclineButton
                setDeclineCookie
                declineButtonText="Refuser"
                onDecline={() => {}}
                location="bottom"
                containerClasses="w-full px-6 py-4 bg-slate-50/90 dark:bg-slate-950/90 text-slate-950 dark:text-white backdrop-blur-sm text-center flex justify-center items-center flex-wrap gap-4 md:gap-8 rounded-t-xl shadow"
                buttonWrapperClasses="space-x-2 md:space-x-4"
                buttonClasses={cn(buttonVariants({variant: "default", size: "sm"}), "", "transition transition-colors ease-in-out duration-300 shadow-lg")}
                declineButtonClasses={cn(buttonVariants({variant: "link", size: "sm"}), "", "text-slate-950 dark:text-white hover:text-white hover:bg-destructive font-normal transition transition-colors ease-in-out duration-300")}
            >
                <div className="flex w-full items-center">
                    <p>Ce site utilise des cookies afin d’améliorer votre expérience de navigation. <SavePreferenceButton/></p>
                </div>
            </CookieConsent>
        </motion.div>
    );
}
