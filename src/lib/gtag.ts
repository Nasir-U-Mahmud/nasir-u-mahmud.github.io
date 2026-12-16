export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

type GTagEvent = {
    action: string;
    category: string;
    label: string;
    value?: number;
};

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({ action, category, label, value }: GTagEvent): void => {
    if (typeof window === "undefined") return;
    const { gtag } = window as GtagWindow;
    gtag?.("event", action, {
        event_category: category,
        event_label: label,
        value,
    });
};
