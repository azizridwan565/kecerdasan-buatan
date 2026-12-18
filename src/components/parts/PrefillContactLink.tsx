"use client";

import type { ReactNode } from "react";
import { CONTACT_PREFILL_EVENT, type ContactPrefill } from "@/lib/contact";

interface PrefillContactLinkProps extends ContactPrefill {
  className?: string;
  children: ReactNode;
}

/**
 * Tautan ke formulir kontak yang sekaligus mengisi topik dan draf pesan.
 * Tanpa JavaScript tetap berfungsi sebagai tautan biasa ke #kontak.
 */
export default function PrefillContactLink({ topic, message, className, children }: PrefillContactLinkProps) {
  const prefill = () => {
    window.dispatchEvent(new CustomEvent<ContactPrefill>(CONTACT_PREFILL_EVENT, { detail: { topic, message } }));
  };

  return (
    <a href="#kontak" className={className} onClick={prefill}>
      {children}
    </a>
  );
}
