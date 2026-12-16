"use client";

import { useEffect } from "react";
import { rememberLeadSource } from "@/lib/analytics";

/** Notes where the visit came from, once per tab, for the lead events. */
export function LeadSource() {
  useEffect(() => rememberLeadSource(), []);
  return null;
}
