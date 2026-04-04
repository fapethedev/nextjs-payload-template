"use client";

import { useEffect } from "react"
import { toast } from "sonner"
import { Wifi, WifiOff } from "lucide-react"

export function UseNetworkStatus() {
    useEffect(() => {
        const handleOnline = () => {
            toast.success("Vous êtes maintenant en ligne", {
                icon: <Wifi />
            });
        };

        const handleOffline = () => {
            toast.error("Vous êtes hors ligne", {
                icon: <WifiOff />,
            });
        };

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    return null;
}
