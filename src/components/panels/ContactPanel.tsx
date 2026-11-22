"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";
import { RESUME_FILENAME, RESUME_PATH } from "../sections";

const { identity, contact } = abdullahAzherChaudhary;

const emptySubscribe = () => () => {};

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = useCallback(async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = contact.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <div className="relative flex flex-col gap-6">
      {/* Bio summary from data file */}
      {identity.summary && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          {identity.summary}
        </p>
      )}

      {/* Direct email card with 1-click copy */}
      {contact.email && (
        <div className="flex flex-col gap-3 rounded-xl border-hairline bg-bg p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border-hairline bg-surface-elevated text-accent">
              <Mail aria-hidden className="size-4" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="block break-all font-mono text-xs text-foreground underline-offset-4 hover:text-accent hover:underline sm:text-sm"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            aria-label={`Copy ${contact.email} to clipboard`}
            className={`group relative inline-flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:min-h-0 sm:w-auto ${
              copied
                ? "border border-accent/50 bg-accent/15 font-medium text-accent"
                : "border-hairline bg-surface-elevated text-foreground"
            }`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/55 bg-accent/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            {copied ? (
              <>
                <Check
                  aria-hidden
                  className="relative size-3.5 text-accent"
                  strokeWidth={2}
                />
                <span className="relative">Copied</span>
              </>
            ) : (
              <>
                <Copy
                  aria-hidden
                  className="relative size-3.5 text-muted group-hover:text-accent"
                  strokeWidth={1.6}
                />
                <span className="relative">Copy email</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Resume download card */}
      <div className="flex flex-col gap-3 rounded-xl border-hairline bg-bg p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border-hairline bg-surface-elevated text-accent">
            <FileText aria-hidden className="size-4" strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Resume
            </p>
            <p className="truncate font-mono text-xs text-foreground sm:text-sm">
              {RESUME_FILENAME}
            </p>
          </div>
        </div>

        <a
          href={RESUME_PATH}
          download={RESUME_FILENAME}
          className="group relative inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-4 py-2 font-mono text-xs font-medium text-bg transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:min-h-0 sm:w-auto"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-white/15 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <Download
            aria-hidden
            className="relative size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            strokeWidth={2}
          />
          <span className="relative">Download Resume</span>
        </a>
      </div>

      {/* Location & Phone */}
      {(contact.location || contact.phone) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {contact.location && (
            <div className="flex min-w-0 items-center gap-3.5 rounded-xl border-hairline bg-bg p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-hairline bg-surface-elevated text-accent">
                <MapPin aria-hidden className="size-4" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Location
                </p>
                <p className="text-sm text-foreground">{contact.location}</p>
              </div>
            </div>
          )}

          {contact.phone && (
            <div className="flex min-w-0 items-center gap-3.5 rounded-xl border-hairline bg-bg p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-hairline bg-surface-elevated text-accent">
                <Phone aria-hidden className="size-4" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Phone
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="block font-mono text-sm text-foreground underline-offset-4 hover:text-accent hover:underline"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Profiles & Links */}
      {contact.links.length > 0 && (
        <section
          aria-labelledby="contact-links-heading"
          className="flex flex-col gap-3"
        >
          <h3
            id="contact-links-heading"
            className="font-mono text-xs uppercase tracking-wider text-muted"
          >
            Links
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contact.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-w-0 items-center justify-between gap-3 rounded-xl border-hairline bg-bg px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/45 bg-surface-elevated/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div className="relative min-w-0">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {link.label}
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted">
                    {link.url.replace(/^https?:\/\/(www\.)?/, "")}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="relative size-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={1.6}
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Toast feedback portaled to body so overflow-hidden panels never clip it */}
      {isClient &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed bottom-4 left-4 right-4 z-50 flex justify-center sm:bottom-6 sm:left-auto sm:right-6"
          >
            <AnimatePresence>
              {copied && (
                <m.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 rounded-lg border border-accent bg-accent px-3.5 py-2 font-mono text-xs font-medium text-bg"
                >
                  <Check aria-hidden className="size-3.5" strokeWidth={2.2} />
                  <span>Email copied to clipboard</span>
                </m.div>
              )}
            </AnimatePresence>
          </div>,
          document.body,
        )}
    </div>
  );
}
