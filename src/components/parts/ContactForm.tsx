"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, Check, ChevronDown, Spinner } from "@/components/parts/Icons";
import { cn } from "@/lib/cn";
import {
  CONTACT_FIELDS,
  CONTACT_PREFILL_EVENT,
  CONTACT_TOPICS,
  ContactSubmitError,
  MESSAGE_MAX,
  MESSAGE_MIN,
  countCharacters,
  submitContact,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactPrefill,
  type ContactReceipt,
  type ContactTopic,
  type ContactValues,
  type SubmitFailure,
} from "@/lib/contact";
import { formatNumber } from "@/lib/format";
import { btnOutline, btnPrimary } from "@/lib/ui";

const EMPTY: ContactValues = { name: "", email: "", phone: "", topic: CONTACT_TOPICS[0], message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; receipt: ContactReceipt }
  | { kind: "error"; reason: SubmitFailure };

const FAILURE_TEXT: Record<SubmitFailure, string> = {
  offline: "Perangkat Anda sedang luring. Periksa koneksi internet, lalu kirim ulang.",
  unknown: "Terjadi gangguan saat mengirim. Coba lagi beberapa saat lagi.",
};

const controlBase =
  "block w-full rounded-md border bg-ink px-3.5 text-base text-mist transition-colors duration-200 placeholder:text-lilac/65 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent-bright md:text-sm";

function controlClass(invalid: boolean, extra: string): string {
  return cn(controlBase, invalid ? "border-danger" : "border-line hover:border-line-strong", extra);
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[12.5px] leading-snug text-danger">
      <AlertCircle className="mt-px size-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, optional, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-xs font-semibold text-mist">
          {label}
        </label>
        {optional ? <span className="text-[11px] text-lilac/75">Opsional</span> : null}
      </div>
      {children}
      {error ? <ErrorText id={`${id}-galat`}>{error}</ErrorText> : null}
    </div>
  );
}

interface ContactFormProps {
  /** Alamat surel yang ditawarkan sebagai jalur lain selama formulir belum terhubung ke server. */
  fallbackEmail: string;
}

export default function ContactForm({ fallbackEmail }: ContactFormProps) {
  const uid = useId();
  const ids = {
    name: `${uid}-nama`,
    email: `${uid}-surel`,
    phone: `${uid}-telepon`,
    topic: `${uid}-topik`,
    message: `${uid}-pesan`,
  };

  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const controls = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({});
  const successPanel = useRef<HTMLDivElement>(null);
  const previousKind = useRef<Status["kind"]>("idle");

  // Pindahkan fokus mengikuti pergantian tampilan: ke panel hasil, lalu kembali ke isian pertama.
  useEffect(() => {
    if (status.kind === "success") successPanel.current?.focus();
    else if (status.kind === "idle" && previousKind.current === "success") controls.current.name?.focus();
    previousKind.current = status.kind;
  }, [status.kind]);

  // Isi awal dari bagian lain halaman, tanpa menimpa pesan yang sudah ditulis pengguna.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<ContactPrefill>).detail;
      if (!detail) return;
      setStatus((current) => (current.kind === "submitting" ? current : { kind: "idle" }));
      setValues((current) => ({
        ...current,
        topic: detail.topic,
        message: current.message.trim() ? current.message : detail.message,
      }));
      setErrors((current) => ({ ...current, message: undefined }));
    };
    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, []);

  const setField = (field: ContactField, value: string) => {
    const next: ContactValues = { ...values, [field]: value };
    setValues(next);
    if (status.kind === "error") setStatus({ kind: "idle" });
    // Setelah sebuah isian pernah diperiksa, galatnya ikut diperbarui selagi pengguna mengetik.
    if (touched[field] || attempted) {
      setErrors((current) => ({ ...current, [field]: validateField(field, next) }));
    }
  };

  const blurField = (field: ContactField) => {
    // Isian kosong yang hanya dilewati tidak langsung ditegur; itu tugas tombol kirim.
    if (!attempted && !values[field].trim()) return;
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: validateField(field, values) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.kind === "submitting") return;

    const found = validateContact(values);
    setErrors(found);
    setAttempted(true);

    const firstInvalid = CONTACT_FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      controls.current[firstInvalid]?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const receipt = await submitContact(values);
      setValues(EMPTY);
      setErrors({});
      setTouched({});
      setAttempted(false);
      setStatus({ kind: "success", receipt });
    } catch (error) {
      setStatus({ kind: "error", reason: error instanceof ContactSubmitError ? error.reason : "unknown" });
    }
  };

  if (status.kind === "success") {
    const { mode, payload } = status.receipt;
    const firstName = payload.name.split(/\s+/)[0];

    return (
      <div
        ref={successPanel}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-line bg-panel p-6 outline-none sm:p-8"
      >
        <span className="grid size-11 place-items-center rounded-full bg-accent/25 text-lilac">
          <Check className="size-5" />
        </span>
        <h3 className="mt-5 font-serif text-2xl font-semibold leading-tight text-mist">
          Terima kasih, {firstName}.
        </h3>

        {mode === "simulasi" ? (
          <>
            <p className="mt-3 text-[15px] leading-[1.65] text-lilac">Isian Anda lengkap dan lolos validasi.</p>
            <p className="mt-4 rounded-md border border-line bg-ink px-4 py-3 text-[13px] leading-[1.6] text-lilac">
              <strong className="font-semibold text-mist">Mode pratinjau.</strong> Formulir ini belum terhubung ke
              server, jadi pesan belum diteruskan ke tim kami. Untuk keperluan mendesak, kirim surel ke{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="font-semibold text-mist underline [overflow-wrap:anywhere] decoration-line-strong underline-offset-4 transition-colors hover:decoration-lilac"
              >
                {fallbackEmail}
              </a>
              .
            </p>
          </>
        ) : (
          <p className="mt-3 text-[15px] leading-[1.65] text-lilac">
            Pesan Anda sudah kami terima dan akan diteruskan ke tim terkait.
          </p>
        )}

        <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="text-lilac/85">Topik</dt>
            <dd className="mt-1 font-semibold text-mist">{payload.topic}</dd>
          </div>
          <div>
            <dt className="text-lilac/85">Surel balasan</dt>
            <dd className="mt-1 font-semibold text-mist [overflow-wrap:anywhere]">{payload.email}</dd>
          </div>
        </dl>

        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={cn(btnOutline, "mt-7")}>
          Tulis pesan lain
        </button>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const invalidCount = CONTACT_FIELDS.filter((field) => errors[field]).length;
  const messageLength = countCharacters(values.message);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Formulir kontak"
      className="rounded-lg border border-line bg-panel p-5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={ids.name} label="Nama Lengkap" error={errors.name}>
          <input
            ref={(node) => {
              controls.current.name = node;
            }}
            id={ids.name}
            name="nama"
            type="text"
            autoComplete="name"
            required
            placeholder="Nama Anda"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            onBlur={() => blurField("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${ids.name}-galat` : undefined}
            className={controlClass(Boolean(errors.name), "h-11")}
          />
        </Field>

        <Field id={ids.email} label="Surel" error={errors.email}>
          <input
            ref={(node) => {
              controls.current.email = node;
            }}
            id={ids.email}
            name="surel"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="nama@instansi.co.id"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            onBlur={() => blurField("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${ids.email}-galat` : undefined}
            className={controlClass(Boolean(errors.email), "h-11")}
          />
        </Field>

        <Field id={ids.phone} label="Telepon" optional error={errors.phone}>
          <input
            ref={(node) => {
              controls.current.phone = node;
            }}
            id={ids.phone}
            name="telepon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+62 812 xxxx xxxx"
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
            onBlur={() => blurField("phone")}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${ids.phone}-galat` : undefined}
            className={controlClass(Boolean(errors.phone), "h-11")}
          />
        </Field>

        <Field id={ids.topic} label="Topik">
          <div className="relative">
            <select
              id={ids.topic}
              name="topik"
              value={values.topic}
              onChange={(event) => setValues({ ...values, topic: event.target.value as ContactTopic })}
              className={controlClass(false, "h-11 appearance-none pr-10")}
            >
              {CONTACT_TOPICS.map((topic) => (
                <option key={topic} value={topic} className="bg-panel text-mist">
                  {topic}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-lilac" />
          </div>
        </Field>

        <div className="sm:col-span-2">
          <label htmlFor={ids.message} className="mb-2 block text-xs font-semibold text-mist">
            Pesan
          </label>
          <textarea
            ref={(node) => {
              controls.current.message = node;
            }}
            id={ids.message}
            name="pesan"
            rows={5}
            required
            placeholder="Tuliskan maksud dan keperluan Anda..."
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            onBlur={() => blurField("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`${errors.message ? `${ids.message}-galat` : `${ids.message}-petunjuk`} ${ids.message}-hitung`}
            className={controlClass(Boolean(errors.message), "min-h-[132px] resize-y py-3 leading-[1.6]")}
          />
          <div className="flex items-start justify-between gap-4">
            {errors.message ? (
              <ErrorText id={`${ids.message}-galat`}>{errors.message}</ErrorText>
            ) : (
              <p id={`${ids.message}-petunjuk`} className="mt-2 text-xs text-lilac/75">
                Minimal {MESSAGE_MIN} karakter.
              </p>
            )}
            <p
              id={`${ids.message}-hitung`}
              className={cn(
                "mt-2 shrink-0 text-xs tabular-nums",
                messageLength > MESSAGE_MAX ? "text-danger" : "text-lilac/75",
              )}
            >
              <span className="sr-only">Jumlah karakter: </span>
              {formatNumber(messageLength)}/{formatNumber(MESSAGE_MAX)}
            </p>
          </div>
        </div>
      </div>

      {status.kind === "error" ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-[13px] leading-[1.55] text-danger"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong className="font-semibold">Pesan belum terkirim.</strong> {FAILURE_TEXT[status.reason]}
          </p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          aria-disabled={submitting}
          className={cn(btnPrimary, "w-full sm:w-auto", submitting && "cursor-progress opacity-80")}
        >
          {submitting ? (
            <>
              <Spinner className="size-4 animate-spin" />
              Mengirim…
            </>
          ) : status.kind === "error" ? (
            "Kirim ulang"
          ) : (
            "Kirim Pesan"
          )}
        </button>
        <p role="alert" className="text-[13px] leading-snug text-danger">
          {attempted && invalidCount > 0 ? `${invalidCount} isian perlu diperbaiki sebelum pesan dapat dikirim.` : ""}
        </p>
      </div>
    </form>
  );
}
