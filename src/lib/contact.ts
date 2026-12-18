import { formatNumber } from "@/lib/format";

export const CONTACT_TOPICS = [
  "Informasi Perusahaan",
  "Kemitraan & Pengadaan",
  "Hubungan Investor",
  "Media & Siaran Pers",
  "Karier",
  "Lainnya",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactValues {
  name: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  message: string;
}

/** Isian yang divalidasi. Topik selalu berisi pilihan yang sah. */
export type ContactField = "name" | "email" | "phone" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export const NAME_MIN = 2;
export const NAME_MAX = 80;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 1000;
const PHONE_MIN_DIGITS = 8;
const PHONE_MAX_DIGITS = 15;

const HAS_LETTER = new RegExp("\\p{L}", "u");
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARACTERS = /^[\d\s()+.-]+$/;

/** Panjang teks tanpa spasi di awal/akhir, dihitung per karakter (emoji = 1). */
export function countCharacters(text: string): number {
  return Array.from(text.trim()).length;
}

function validateName(raw: string): string | undefined {
  const length = countCharacters(raw);
  if (length === 0) return "Nama lengkap wajib diisi.";
  if (length < NAME_MIN) return `Nama terlalu pendek. Tulis minimal ${NAME_MIN} karakter.`;
  if (length > NAME_MAX) return `Nama terlalu panjang. Maksimal ${NAME_MAX} karakter.`;
  if (!HAS_LETTER.test(raw)) return "Nama harus mengandung huruf, bukan hanya angka atau simbol.";
  return undefined;
}

function validateEmail(raw: string): string | undefined {
  const email = raw.trim();
  if (!email) return "Alamat surel wajib diisi.";
  if (/\s/.test(email)) return "Alamat surel tidak boleh mengandung spasi.";

  const parts = email.split("@");
  if (parts.length === 1) return "Alamat surel harus memuat tanda @, contohnya nama@instansi.co.id.";
  if (parts.length > 2) return "Alamat surel hanya boleh memuat satu tanda @.";

  const [local, domain] = parts;
  if (!local) return "Tulis nama pengguna sebelum tanda @.";
  if (!domain) return "Tulis nama domain setelah tanda @, contohnya instansi.co.id.";
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
    return "Nama domain surel tidak valid. Periksa letak tanda titiknya.";
  }
  if (!EMAIL_SHAPE.test(email)) return "Domain surel belum lengkap. Tambahkan akhiran seperti .co.id atau .com.";
  return undefined;
}

function validatePhone(raw: string): string | undefined {
  const phone = raw.trim();
  if (!phone) return undefined; // opsional
  if (!PHONE_CHARACTERS.test(phone)) return "Nomor telepon hanya boleh berisi angka, spasi, dan tanda + ( ) - .";
  if (phone.lastIndexOf("+") > 0) return "Tanda + hanya boleh berada di awal nomor.";

  const digits = phone.replace(/\D/g, "").length;
  if (digits < PHONE_MIN_DIGITS) {
    return `Nomor telepon terlalu pendek: baru ${digits} dari minimal ${PHONE_MIN_DIGITS} digit.`;
  }
  if (digits > PHONE_MAX_DIGITS) return `Nomor telepon terlalu panjang. Maksimal ${PHONE_MAX_DIGITS} digit.`;
  return undefined;
}

function validateMessage(raw: string): string | undefined {
  const length = countCharacters(raw);
  if (length === 0) return "Pesan wajib diisi.";
  if (length < MESSAGE_MIN) return `Pesan terlalu pendek: baru ${length} dari minimal ${MESSAGE_MIN} karakter.`;
  if (length > MESSAGE_MAX) {
    return `Pesan terlalu panjang: ${formatNumber(length)} dari maksimal ${formatNumber(MESSAGE_MAX)} karakter.`;
  }
  return undefined;
}

const validators: Record<ContactField, (value: string) => string | undefined> = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  message: validateMessage,
};

export const CONTACT_FIELDS = Object.keys(validators) as ContactField[];

export function validateField(field: ContactField, values: ContactValues): string | undefined {
  return validators[field](values[field]);
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of CONTACT_FIELDS) {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

/* ---------------------------------------------------------------------------
   Isi awal formulir dari bagian lain halaman (mis. "Minta siaran pers lengkap").
   --------------------------------------------------------------------------- */

export const CONTACT_PREFILL_EVENT = "kontak:isi-awal";

export interface ContactPrefill {
  topic: ContactTopic;
  message: string;
}

/* ---------------------------------------------------------------------------
   Pengiriman

   BELUM ADA BACKEND. `submitContact` adalah satu-satunya titik sambung: saat ini
   ia hanya merapikan data, menolak bila peramban sedang luring, lalu menunggu
   sebentar untuk meniru jeda jaringan. Tidak ada pesan yang dikirim ke mana pun,
   dan `mode: "simulasi"` membuat antarmuka mengatakan hal itu secara terbuka.

   Saat API tersedia: ganti isi fungsi ini dengan `fetch`, lempar
   `ContactSubmitError` bila gagal, dan kembalikan `mode: "server"`.
   --------------------------------------------------------------------------- */

export type SubmitFailure = "offline" | "unknown";

export class ContactSubmitError extends Error {
  readonly reason: SubmitFailure;

  constructor(reason: SubmitFailure) {
    super(`Pengiriman gagal: ${reason}`);
    this.name = "ContactSubmitError";
    this.reason = reason;
  }
}

export interface ContactReceipt {
  mode: "simulasi" | "server";
  payload: ContactValues;
}

const SIMULATED_LATENCY_MS = 900;

export async function submitContact(values: ContactValues): Promise<ContactReceipt> {
  const payload: ContactValues = {
    ...values,
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    message: values.message.trim(),
  };

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new ContactSubmitError("offline");
  }

  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return { mode: "simulasi", payload };
}
