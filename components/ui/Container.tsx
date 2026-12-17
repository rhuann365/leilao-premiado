import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Limita a largura do conteúdo e aplica margens laterais. Mobile first. */
export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-xl px-4 sm:px-6 md:max-w-2xl lg:max-w-5xl", className)} {...rest} />;
}
