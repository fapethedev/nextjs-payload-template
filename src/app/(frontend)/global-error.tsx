"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import {useEffect} from "react";


export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        Sentry.captureException(error);
        console.error(error);
    }, [error]);

    return (
        <html lang="en">
            <body>
                <NextError statusCode={0} />
            </body>
        </html>
    );
}
