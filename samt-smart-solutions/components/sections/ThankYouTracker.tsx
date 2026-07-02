"use client";

import { useEffect } from "react";
import { trackConversion } from "@/lib/analytics";

export default function ThankYouTracker() {
  useEffect(() => {
    trackConversion("thank_you_view");
  }, []);
  return null;
}
