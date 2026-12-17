import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-xl font-display font-semibold tracking-wide transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-electric-500 to-cyan-400 text-ink-950 shadow-glow hover:brightness-110 hover:shadow-[0_0_0_1px_rgb(34_211_238/0.5),0_10px_34px_-6px_rgb(34_211_238/0.55)]",
  secondary:
    "border border-line-strong bg-navy-800/80 text-text-primary hover:border-electric-500/60 hover:bg-navy-700",
  ghost: "text-text-secondary hover:bg-white/5 hover:text-text-primary",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-4 text-sm",
  lg: "h-14 px-6 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

/** Brilho que atravessa o botão principal ao passar o mouse. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );
}

function classesFor({ variant = "primary", size = "md", fullWidth, className }: CommonProps) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

/** Botão comum (ações na própria página). */
export function Button({
  variant = "primary",
  size,
  fullWidth,
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button type={type} className={classesFor({ variant, size, fullWidth, className, children })} {...rest}>
      {variant === "primary" && <Sheen />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

/** Botão com aparência de botão que leva para outro endereço. */
export function ButtonLink({
  variant = "primary",
  size,
  fullWidth,
  className,
  children,
  href,
  external,
  ...rest
}: CommonProps & { href: string; external?: boolean } & Omit<
    ComponentProps<"a">,
    "children" | "className" | "href"
  >) {
  const classes = classesFor({ variant, size, fullWidth, className, children });
  const content = (
    <>
      {variant === "primary" && <Sheen />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
