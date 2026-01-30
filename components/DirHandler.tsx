"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function DirHandler() {
    const { i18n } = useTranslation();

    useEffect(() => {
        const html = document.documentElement;
        const newDir = i18n.dir();
        const newLang = i18n.language;

        html.dir = newDir;
        html.lang = newLang;

        if (newDir === "rtl") {
            html.classList.add("rtl");
            html.classList.remove("ltr");
        } else {
            html.classList.add("ltr");
            html.classList.remove("rtl");
        }
    }, [i18n.language, i18n]);

    return null;
}