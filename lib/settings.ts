// The few things to fill in before the website goes live.

/** WhatsApp number with country code and no spaces, for example 919800000000. Empty = not ready to go live. */
export const WHATSAPP = '918469974471';

/** Turn on only when the CRM really works. It adds the CRM and reminders to Home and the plans. */
export const CRM_READY = false;

/** Folder the site sits in. Empty on odakh.in. Set it only to host a hidden copy in a folder. */
export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

/** Google can list the site only on its own address, with the WhatsApp number in place. */
export const LIVE = Boolean(WHATSAPP) && !BASE;
