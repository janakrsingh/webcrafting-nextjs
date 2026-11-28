import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  icon,
  ariaLabel,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`button-link button-link--${variant} ${className}`.trim()}
      aria-label={ariaLabel}
      {...props}
    >
      <span>{children}</span>
      {icon}
    </Link>
  );
}
