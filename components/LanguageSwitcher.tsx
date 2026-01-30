"use client";

import { useTranslation } from "react-i18next";
import { useRouter, usePathname } from "next/navigation";
import { useTransition } from "react";

export default function LanguageSwitch() {
    const { i18n } = useTranslation();
    const router = useRouter();
    const pathname = usePathname();
    const currentLang = i18n.language;
    const [isPending, startTransition] = useTransition();

    const toggleLanguage = () => {
        const nextLang = currentLang.startsWith("fa") ? "en" : "fa";

        startTransition(() => {
            const newPath = pathname.replace(/^\/(fa|en)/, `/${nextLang}`);
            router.replace(newPath || `/${nextLang}`);

            i18n.changeLanguage(nextLang);
        });
    };

    const isFa = currentLang.startsWith("fa");

    return (
        <label className="inline-flex items-center cursor-pointer gap-2">
            <span className={`text-sm font-medium ${isFa ? "text-black" : "text-gray-500"}`}>FA</span>

            <div className="relative">
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={isFa}
                    onChange={toggleLanguage}
                    disabled={isPending}
                />
                <div
                    className={`
            w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer
            peer-checked:bg-black after:content-[''] after:absolute
            after:top-[2px] after:left-[2px] after:bg-white after:rounded-full
            after:h-5 after:w-5 after:transition-all
            peer-checked:after:translate-x-5
            ${isPending ? "opacity-50" : ""}
          `}
                ></div>
            </div>

            <span className={`text-sm font-medium ${!isFa ? "text-black" : "text-gray-500"}`}>EN</span>
        </label>
    );
}