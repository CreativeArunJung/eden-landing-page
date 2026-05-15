import Link from "next/link";
import { ShoppingBag } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const classes =
    variant === "primary"
      ? "bg-ember text-white shadow-soft hover:bg-orange-600"
      : "border border-ink/15 bg-white text-ink hover:border-ember/40 hover:text-orange-700";

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold transition ${classes}`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      {children}
    </Link>
  );
}
