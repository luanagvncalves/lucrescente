"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function ProductProfileLayout({ purchase, feedback, details }: { purchase: ReactNode; feedback: ReactNode; details: ReactNode }) {
  const layout = useRef<HTMLDivElement>(null);
  const purchaseColumn = useRef<HTMLDivElement>(null);
  const detailsColumn = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = layout.current;
    const purchase = purchaseColumn.current;
    const details = detailsColumn.current;
    if (!root || !purchase || !details) return;

    function placeFeedback() {
      if (!root || !purchase || !details) return;
      const leftHeight = purchase.offsetHeight;
      const rightHeight = details.offsetHeight;
      const rightIsShorter = rightHeight < leftHeight;
      root.dataset.feedbackColumn = rightIsShorter ? "details" : "purchase";
      root.style.setProperty("--feedback-offset", `${rightIsShorter ? rightHeight : leftHeight}px`);
    }

    placeFeedback();
    const observer = new ResizeObserver(placeFeedback);
    observer.observe(purchase);
    observer.observe(details);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layout} className="product-profile-layout mt-6">
      <div ref={purchaseColumn} className="product-profile-purchase flex min-w-0 flex-col gap-4">{purchase}</div>
      <div className="product-profile-feedback min-w-0">{feedback}</div>
      <div ref={detailsColumn} className="product-profile-details min-w-0" data-product-details>{details}</div>
    </div>
  );
}
