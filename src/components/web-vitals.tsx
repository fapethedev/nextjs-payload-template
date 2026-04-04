"use client";

import {useReportWebVitals} from "next/web-vitals";
import {sendGAEvent} from "@/lib/tracking/utils.tracking";

type ReportWebVitalsCallback = Parameters<typeof useReportWebVitals>[0]

const handleWebVitals: ReportWebVitalsCallback = (metric) => {
    switch (metric.name) {
        case 'FCP': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
        case 'LCP': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
        case 'CLS': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
        case 'TTFB': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
        case 'FID': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
        case 'INP': {
            sendGAEvent({
                action: metric.name,
                label: metric.id,
                value:  metric.value * 1000
            });

            break;
        }
    }
}

export function WebVitals() {
    useReportWebVitals(handleWebVitals);

    return null;
}
