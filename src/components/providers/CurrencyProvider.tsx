"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { buildWaLink } from "@/lib/config";
import type { CurrencyCode, SimulatorTier } from "@/lib/pricing-data";

interface ZivaContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  activeTier: SimulatorTier;
  setActiveTier: (tier: SimulatorTier) => void;
  jumpToTier: (tier: SimulatorTier) => void;
  modalOpen: boolean;
  modalTier: SimulatorTier;
  setModalTier: (tier: SimulatorTier) => void;
  openBotModal: (tier?: SimulatorTier) => void;
  closeBotModal: () => void;
}

const ZivaContext = createContext<ZivaContextValue | null>(null);

const STORAGE_KEY = "ziva_currency";
const currencyListeners = new Set<() => void>();
let inMemoryCurrency: CurrencyCode | null = null;

function notifyCurrencyListeners() {
  for (const listener of currencyListeners) {
    listener();
  }
}

function subscribeCurrency(listener: () => void) {
  currencyListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      inMemoryCurrency = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    currencyListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function readClientCurrency(initialGeoCountry: string | null): CurrencyCode {
  if (inMemoryCurrency) {
    return inMemoryCurrency;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "INR" || saved === "USD") {
      return saved;
    }
    if (initialGeoCountry === "IN") return "INR";
    if (initialGeoCountry) return "USD";

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" ? "INR" : "USD";
  } catch {
    return initialGeoCountry === "IN" || !initialGeoCountry ? "INR" : "USD";
  }
}

export function getTierTestPrompt(tier: SimulatorTier): string {
  switch (tier) {
    case "desk":
      return "Hi Ziva, I want to test Ziva Desk (Menus and Google Sheets demo).";
    case "ai":
      return "Hi Ziva, I want to test Ziva AI (Gujarati and Hinglish catalog demo).";
    case "flow":
      return "Hi Ziva, I want to test Ziva Flow (Shopify, payment link, and GST invoice demo).";
  }
}

export function getTierWaHref(tier: SimulatorTier): string {
  return buildWaLink(getTierTestPrompt(tier));
}

export function CurrencyProvider({
  initialGeoCountry,
  children,
}: {
  initialGeoCountry: string | null;
  children: React.ReactNode;
}) {
  const serverDefault: CurrencyCode =
    initialGeoCountry === "IN" ? "INR" : initialGeoCountry ? "USD" : "INR";

  const syncedCurrency = useSyncExternalStore(
    subscribeCurrency,
    () => readClientCurrency(initialGeoCountry),
    () => serverDefault
  );

  const [activeTier, setActiveTier] = useState<SimulatorTier>("desk");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState<SimulatorTier>("ai");

  const setCurrency = useCallback((next: CurrencyCode) => {
    inMemoryCurrency = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted WebViews.
    }
    notifyCurrencyListeners();
  }, []);

  const jumpToTier = useCallback((tier: SimulatorTier) => {
    setActiveTier(tier);
    const el = document.getElementById("demo");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const openBotModal = useCallback(
    (tier?: SimulatorTier) => {
      setModalTier(tier ?? activeTier);
      setModalOpen(true);
    },
    [activeTier]
  );

  const closeBotModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <ZivaContext.Provider
      value={{
        currency: syncedCurrency,
        setCurrency,
        activeTier,
        setActiveTier,
        jumpToTier,
        modalOpen,
        modalTier,
        setModalTier,
        openBotModal,
        closeBotModal,
      }}
    >
      {children}
    </ZivaContext.Provider>
  );
}

export function useZiva() {
  const ctx = useContext(ZivaContext);
  if (!ctx) {
    throw new Error("useZiva must be used inside CurrencyProvider");
  }
  return ctx;
}
