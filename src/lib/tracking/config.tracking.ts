"use client";

export const IS_GTM_ENABLED =
    process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID !== undefined &&
    process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID !== "";

export const trackingConfig = {
    gtmId: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || "",
    cookieBannerCookieName: "cookieConsent",
}