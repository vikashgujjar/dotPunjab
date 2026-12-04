"use client";

import type { InputHTMLAttributes } from "react";
import { tr } from "@/lib/i18n";
import { useLocale } from "./locale";

/** An input whose placeholder follows the interface language. */
export function TrInput({
  placeholder = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { placeholder?: string }) {
  const locale = useLocale();
  return <input {...rest} placeholder={tr(placeholder, locale)} />;
}
