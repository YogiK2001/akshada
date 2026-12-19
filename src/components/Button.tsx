import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "quiet";

const base =
  "inline-flex min-h-14 items-center justify-center px-7 text-[19px] rounded-[3px] font-semibold leading-none whitespace-nowrap select-none transition-[background-color,color,transform] duration-200 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary: `${base} bg-kumkum text-paper hover:bg-kumkum-deep`,
  outline: `${base} border border-current hover:bg-ink hover:text-plaster hover:border-ink`,
  quiet: "text-link font-semibold",
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button type={type} className={`${variants[variant]} ${className}`} {...rest} />;
}

/**
 * A link styled as a button. Internal paths ("/cart/") go through next/link, which adds the base path itself:
 * never wrap them in asset(). http(s) links open in a new tab.
 */
export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; variant?: ButtonVariant; children: ReactNode }) {
  const cls = `${variants[variant]} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
