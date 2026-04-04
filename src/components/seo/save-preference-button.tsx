"use client";

import {useState} from "react";

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";
import {Switch} from "@/components/ui/switch";
import {grantConsentForPreference} from "@/lib/tracking/utils.tracking";


const SwitchRow = ({
                       label,
                       checked,
                       onChange,
                   }: {
    label: string;
    checked: boolean;
    onChange?: () => void;
}) => (
    <div className="flex items-center space-x-2">
        <Switch disabled id={label} checked={checked} onCheckedChange={onChange} />
        <Label htmlFor={label}>{label}</Label>
    </div>
);


export default function SavePreferenceButton() {
    const [preferences, setPreferences] = useState({
        analytics_storage: false,
        ad_storage: false,
        ad_user_data: false,
        ad_personalization: false,
    });

    const toggle = (key: keyof typeof preferences) => {
        setPreferences((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const savePreferences = () => {
        const consentObject = {
            analytics_storage: preferences.analytics_storage ? "granted" : "denied",
            ad_storage: preferences.ad_storage ? "granted" : "denied",
            ad_user_data: preferences.ad_user_data ? "granted" : "denied",
            ad_personalization: preferences.ad_personalization ? "granted" : "denied",
        };

        grantConsentForPreference(consentObject);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="link" size="sm" className="font-normal dark:text-white normal-case px-0 no-underline">En savoir plus.</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-slate-50 dark:bg-slate-950">
                <DialogHeader>
                    <DialogTitle>Les types de cookies</DialogTitle>
                    <DialogDescription>
                        Découvrez les differents cookies utilisez par ce site.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-2">
                    <div className="grid flex-1 gap-2">
                        <SwitchRow label="Mesures" checked/>
                        <SwitchRow label="Analytics" checked/>
                        <SwitchRow label="Publicités" checked/>
                        <SwitchRow label="Personnalisation" checked/>
                    </div>
                </div>
                <DialogFooter className="sm:justify-start">
                    <DialogClose asChild>
                        <Button type="button" variant="default" onClick={(event) => {
                            event.preventDefault();
                            const rcc = document.getElementById("rcc-confirm-button");
                            rcc?.click();
                        }}>
                            Accepter
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
