"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Estado da DEMONSTRAÇÃO de lances.
 *
 * Tudo fica só na memória da aba aberta: ao recarregar a página, some.
 * Nada é enviado a servidor, salvo no aparelho, cobrado ou registrado.
 * O telefone nem chega aqui: só o apelido, para a saudação na tela.
 */
type BidDemoState = {
  nickname: string | null;
  bids: number;
  maxBids: number;
  isOpen: boolean;
  register: (nickname: string) => void;
  addBids: (amount: number) => void;
  reset: () => void;
  open: () => void;
  close: () => void;
};

const BidDemoContext = createContext<BidDemoState | null>(null);

export function BidDemoProvider({ maxBids, children }: { maxBids: number; children: ReactNode }) {
  const [nickname, setNickname] = useState<string | null>(null);
  const [bids, setBids] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const addBids = useCallback(
    (amount: number) => setBids((current) => Math.min(current + amount, maxBids)),
    [maxBids],
  );

  const value = useMemo<BidDemoState>(
    () => ({
      nickname,
      bids,
      maxBids,
      isOpen,
      register: setNickname,
      addBids,
      reset: () => {
        setBids(0);
        setNickname(null);
      },
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [nickname, bids, maxBids, isOpen, addBids],
  );

  return <BidDemoContext.Provider value={value}>{children}</BidDemoContext.Provider>;
}

export function useBidDemo(): BidDemoState {
  const context = useContext(BidDemoContext);
  if (!context) throw new Error("useBidDemo precisa estar dentro de <BidDemoProvider>.");
  return context;
}
