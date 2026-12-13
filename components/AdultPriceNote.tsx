"use client";

import { useEffect, useState } from "react";
import { Ticket } from "lucide-react";
import {
  FREE_ADULT_LIMIT,
  HOLIDAY_PASS_PRICE,
  holidayPassOnSale,
  UNLOCK_18_PRICE,
} from "@/lib/monetization";

/** One honest line on 18+ pages saying what is free and what the pass costs,
 * so the paywall never comes as a surprise. Prices only; the buy buttons stay
 * in the paywall. */
export function AdultPriceNote({ className = "" }: { className?: string }) {
  const [holiday, setHoliday] = useState(true);
  useEffect(() => setHoliday(holidayPassOnSale()), []);

  return (
    <p
      className={`inline-flex items-start gap-2 text-pretty text-xs font-semibold text-muted sm:text-sm ${className}`}
    >
      <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden />
      <span>
        {FREE_ADULT_LIMIT} cards free, no signup. Then {UNLOCK_18_PRICE} for tonight
        {holiday ? ` or ${HOLIDAY_PASS_PRICE} until Jan 2` : ""}. One pass covers
        the whole group.
      </span>
    </p>
  );
}
