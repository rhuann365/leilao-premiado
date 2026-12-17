"use client";

import { Gavel } from "lucide-react";
import { useBidDemo } from "@/components/bid-demo/BidDemoProvider";
import { Button } from "@/components/ui/Button";

/** Abre a janela de lances (demonstração). */
export function BidButton({
  variant = "secondary",
  size = "md",
  fullWidth,
  className,
}: {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}) {
  const { open, nickname } = useBidDemo();
  return (
    <Button variant={variant} size={size} fullWidth={fullWidth} className={className} onClick={open}>
      <Gavel aria-hidden className="size-4" />
      {nickname ? "Dar mais lances" : "Dar lance"}
      <span className="hidden font-normal text-text-secondary min-[360px]:inline">(simulação)</span>
    </Button>
  );
}
