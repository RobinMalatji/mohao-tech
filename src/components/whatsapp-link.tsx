import type { ComponentProps } from "react";
import { site, whatsappHref } from "@/lib/site";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  inverse: "btn-inverse",
  inverseSecondary: "btn-inverse-secondary",
} as const;

type WhatsAppLinkProps = Omit<ComponentProps<"a">, "href"> & {
  message?: string;
  variant?: keyof typeof variants;
  showNumber?: boolean;
};

export function WhatsAppLink({
  message,
  variant = "secondary",
  showNumber = true,
  className = "",
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium tracking-[-0.01em] transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children ??
        (showNumber
          ? `WhatsApp ${site.whatsapp.display}`
          : "Enquire on WhatsApp")}
    </a>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/10 bg-ink px-4 text-sm font-medium text-canvas shadow-lg transition-colors hover:bg-ink/90 sm:bottom-6 sm:right-6"
      aria-label={`Enquire on WhatsApp at ${site.whatsapp.display}`}
    >
      <span aria-hidden="true">WhatsApp</span>
      <span className="hidden sm:inline">{site.whatsapp.display}</span>
    </a>
  );
}
