"use client";

import { useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function saveConsent(value: "accepted" | "declined") {
  localStorage.setItem("cookie-consent", value);
  listeners.forEach((listener) => listener());
}

export default function CookieNotice() {
  // Hidden on the server and during hydration, then read from localStorage.
  const isOpen = useSyncExternalStore(
    subscribe,
    () => !localStorage.getItem("cookie-consent"),
    () => false
  );

  const handleAccept = () => saveConsent("accepted");
  const handleDecline = () => saveConsent("declined");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded border border-[#B9CAD6] bg-white p-4 sm:bottom-6 sm:left-6 sm:right-6 sm:p-5 md:left-auto md:right-8 md:p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <h4 className="font-heading text-sm font-semibold text-foreground">
                Cookie Policy
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#526c7e]">
                We use cookies to analyze traffic, remember your preferences, and
                optimize your experience on our platform. See our{" "}
                <a href="/privacy" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B78B8] font-semibold text-[#245F8F] underline underline-offset-2">Privacy Policy</a>.
              </p>
            </div>
            <div className="btn-pair flex shrink-0 flex-col gap-2 sm:flex-row sm:justify-end sm:gap-0">
              <button type="button" onClick={handleDecline} className="btn btn-tint">
                Decline
              </button>
              <button type="button" onClick={handleAccept} className="btn btn-primary btn-follow">
                Accept all
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
