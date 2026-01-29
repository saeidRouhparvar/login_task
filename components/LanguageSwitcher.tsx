// components/LanguageSwitch.tsx
"use client";

import { useTranslation } from "react-i18next";

export default function LanguageSwitch() {
    const { i18n } = useTranslation();
    const isFa = i18n.language.startsWith("fa");

    return (
        <label className="inline-flex items-center cursor-pointer gap-2">
            <span className="text-sm font-medium text-gray-500">FA</span>

            <div className="relative">
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={isFa}
                    onChange={() => i18n.changeLanguage(isFa ? "en" : "fa")}
                />
                <div className="
          w-11 h-6 bg-gray-200 peer-focus:outline-none 
          rounded-full peer peer-checked:bg-black
          after:content-[''] after:absolute after:top-[2px] after:left-[2px]
          after:bg-white after:rounded-full after:h-5 after:w-5
          after:transition-all peer-checked:after:translate-x-5
          "></div>
            </div>

            <span className="text-sm font-medium text-gray-500">EN</span>
        </label>
    );
}