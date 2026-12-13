"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Gift, KeyRound, Loader2, Lock, Users, Zap } from "lucide-react";
import { track } from "@/lib/analytics";
import { getDeviceId, persistDeviceId } from "@/lib/deviceId";
import {
  HOLIDAY_PASS_PRICE,
  holidayPassOnSale,
  isValidAccessCode,
  passPriceCents,
  UNLOCK_18_PRICE,
  type PassPlan,
} from "@/lib/monetization";

interface PaywallOverlayProps {
  /** Called when a valid access code is entered / checkout succeeds. */
  onUnlock: () => void;
  /** Set when the player opened the paywall early, before the free cards ran
   * out: shows a "keep playing free" way back to the deck. */
  onClose?: () => void;
  /** Free cards still left, for the "keep playing free" button. */
  remaining?: number;
}

/** The standard 18+ paywall, shown once the free preview is spent, anywhere.
 * Sells the single site-wide 24-Hour Party Pass. */
export function PaywallOverlay({ onUnlock, onClose, remaining }: PaywallOverlayProps) {
  const [showCode, setShowCode] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState<PassPlan | null>(null);
  const [showHoliday, setShowHoliday] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [asSheet, setAsSheet] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setAsSheet(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Funnel: how many players hit the paywall, then start checkout.
  useEffect(() => {
    track("paywall_view", {
      page: window.location.pathname,
      trigger: onClose ? "unlock_all" : "limit",
    });
    setShowHoliday(holidayPassOnSale());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submitCode(event: React.FormEvent) {
    event.preventDefault();
    if (isValidAccessCode(code)) {
      setError(false);
      track("access_code_unlock");
      onUnlock();
    } else {
      setError(true);
    }
  }

  async function startCheckout(plan: PassPlan) {
    setCheckoutBusy(plan);
    setCheckoutError(null);
    track("begin_checkout", {
      currency: "USD",
      value: passPriceCents(plan) / 100,
      items: [
        plan === "holiday"
          ? { item_id: "holiday_pass", item_name: "Holiday Pass" }
          : { item_id: "party_pass_24h", item_name: "24-Hour Party Pass" },
      ],
      page: window.location.pathname,
    });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ deviceId: getDeviceId(), plan }),
      });
      const data = (await res.json()) as {
        url?: string;
        deviceId?: string;
        error?: string;
      };
      if (data.url) {
        // Adopt whatever id the session was actually created with, so the
        // success page verifies against the same value.
        if (data.deviceId) persistDeviceId(data.deviceId);
        window.location.href = data.url;
        return;
      }
      setCheckoutError(
        data.error || "Could not start checkout. Please try again.",
      );
    } catch {
      setCheckoutError("Could not reach checkout. Check your connection.");
    } finally {
      setCheckoutBusy(null);
    }
  }

  const panel = (
    <div
      className={
        asSheet
          ? "animate-pop-in flex max-h-[92dvh] w-full flex-col items-center gap-3 overflow-y-auto rounded-t-3xl border border-red-500/40 bg-background p-6 pb-8 text-center shadow-[inset_0_0_60px_-20px_rgba(239,68,68,0.4)]"
          : "animate-pop-in absolute inset-0 z-20 flex flex-col items-center gap-3 overflow-y-auto rounded-3xl border border-red-500/40 bg-background/90 p-6 text-center shadow-[inset_0_0_60px_-20px_rgba(239,68,68,0.4)] backdrop-blur-md [justify-content:safe_center]"
      }
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/15 shadow-[0_0_28px_rgba(251,191,36,0.4)]">
        <Zap className="h-5 w-5 text-amber-300" aria-hidden />
      </span>

      <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.25em] text-red-400">
        {onClose ? "Unlock every card" : <>You&apos;ve reached the free preview</>}
      </p>

      <p className="text-balance text-lg font-extrabold leading-snug text-foreground">
        Keep the party going
      </p>
      <ul className="flex flex-col gap-1 text-left text-sm text-muted">
        <li className="flex items-center gap-2">
          <Zap className="h-4 w-4 shrink-0 text-amber-300" aria-hidden />
          375+ spicy cards: truth or dare, never have I ever, most likely to
          and more
        </li>
        <li className="flex items-center gap-2">
          <Users className="h-4 w-4 shrink-0 text-amber-300" aria-hidden />
          One pass covers the whole group on this phone
        </li>
      </ul>

      <div className="mt-1 flex w-full max-w-xs flex-col gap-2.5">
        <button
          type="button"
          onClick={() => startCheckout("party")}
          disabled={checkoutBusy !== null}
          className="btn-primary w-full"
        >
          {checkoutBusy === "party" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Zap className="h-4 w-4" aria-hidden />
          )}
          Tonight: 24 hours for {UNLOCK_18_PRICE}
        </button>

        {showHoliday ? (
          <button
            type="button"
            onClick={() => startCheckout("holiday")}
            disabled={checkoutBusy !== null}
            className="btn-ghost w-full border border-amber-400/50"
          >
            {checkoutBusy === "holiday" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Gift className="h-4 w-4 text-amber-300" aria-hidden />
            )}
            Holiday Pass: every party until Jan 2 for {HOLIDAY_PASS_PRICE}
          </button>
        ) : null}

        <p className="text-[0.7rem] font-semibold text-subtle">
          Apple Pay, Google Pay or card. Secure checkout by Stripe.
        </p>

        {checkoutError ? (
          <p className="text-xs font-semibold text-rose-400">{checkoutError}</p>
        ) : null}

        {!showCode ? (
          <button
            type="button"
            onClick={() => setShowCode(true)}
            className="btn-ghost w-full text-sm"
          >
            <KeyRound className="h-4 w-4" aria-hidden />
            Already have a pass? Enter access code
          </button>
        ) : (
          <form onSubmit={submitCode} className="flex flex-col gap-2">
            <input
              autoFocus
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setError(false);
              }}
              placeholder="Access code"
              aria-label="Access code"
              aria-invalid={error}
              className="w-full rounded-xl border border-border-strong bg-surface px-3 py-2 text-center text-sm font-semibold uppercase tracking-widest text-foreground outline-none transition-colors placeholder:normal-case placeholder:tracking-normal placeholder:text-subtle focus:border-accent"
            />
            <button type="submit" className="btn-primary w-full text-sm">
              <Lock className="h-4 w-4" aria-hidden />
              Activate pass
            </button>
            {error ? (
              <p className="text-xs font-semibold text-rose-400">
                That code didn&apos;t work. Try again.
              </p>
            ) : null}
          </form>
        )}
      </div>

      <p className="text-[0.7rem] text-subtle">
        One pass unlocks 18+ in every game. No account, no subscription.
      </p>

      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-bold text-muted underline underline-offset-4 hover:text-foreground"
        >
          Keep playing free{remaining ? ` (${remaining} left)` : ""}
        </button>
      ) : null}
    </div>
  );

  if (!asSheet) return panel;
  // On phones the deck area is too short for the whole offer, so show it as
  // a bottom sheet over the page instead (portalled, so no ancestor
  // transform can trap it).
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(event) => {
        if (onClose && event.target === event.currentTarget) onClose();
      }}
    >
      {panel}
    </div>,
    document.body,
  );
}
