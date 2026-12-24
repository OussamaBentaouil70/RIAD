/**
 * POST /api/contact - reservation form mailer (Cloudflare Pages Function + Nodemailer).
 *
 * Expects a JSON body: { name, email, phone, message, website }
 * (`website` is a honeypot field and must always arrive empty).
 * Sends (1) the lead notification to the team and (2) a confirmation to the customer,
 * through Gmail SMTP. Always answers with JSON: { success: boolean, error?: string }.
 *
 * Site texts (name, city, WhatsApp number...) are plain [vars] in wrangler.toml, so this
 * file is identical on every branch. The Gmail login is a secret: Cloudflare dashboard >
 * Pages project > Settings > Variables and Secrets (locally: .dev.vars, see .dev.vars.example).
 */
import { connect } from 'cloudflare:sockets';
import { Buffer } from 'node:buffer';
import { Duplex } from 'node:stream';
import nodemailer from 'nodemailer';

/**
 * A TLS connection opened with Cloudflare's own socket API, presented as the Node stream
 * Nodemailer expects (write, data/end/close/error events, setTimeout).
 */
class CloudflareSocketStream extends Duplex {
  readonly opened: Promise<unknown>;
  private readonly socket: ReturnType<typeof connect>;
  private readonly writer: WritableStreamDefaultWriter<Uint8Array>;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;
  private idleMs = 0;
  private reading = false;

  constructor(hostname: string, port: number) {
    super();
    this.socket = connect({ hostname, port }, { secureTransport: 'on', allowHalfOpen: false });
    this.writer = this.socket.writable.getWriter();
    this.opened = this.socket.opened;
    // Keep a failed connection from surfacing as an unhandled rejection; callers handle it.
    this.opened.catch(() => {});
  }

  setTimeout(ms: number) {
    this.idleMs = ms;
    this.resetIdle();
    return this;
  }

  private resetIdle() {
    clearTimeout(this.idleTimer);
    if (this.idleMs > 0 && !this.destroyed) {
      this.idleTimer = setTimeout(() => this.emit('timeout'), this.idleMs);
    }
  }

  _read() {
    if (this.reading) return;
    this.reading = true;
    const reader = this.socket.readable.getReader();
    const pump = async () => {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          this.resetIdle();
          this.push(Buffer.from(value));
        }
        this.push(null);
      } catch (error) {
        this.destroy(error as Error);
      }
    };
    void pump();
  }

  _write(chunk: Buffer, _encoding: BufferEncoding, callback: (error?: Error | null) => void) {
    this.resetIdle();
    this.writer.write(new Uint8Array(chunk)).then(() => callback(), callback);
  }

  _final(callback: (error?: Error | null) => void) {
    this.writer.close().then(() => callback(), callback);
  }

  _destroy(error: Error | null, callback: (error?: Error | null) => void) {
    clearTimeout(this.idleTimer);
    this.socket.close().catch(() => {});
    callback(error);
  }
}

interface Env {
  /** Gmail address that sends the emails */
  GMAIL_USER?: string;
  /** Google App Password (not the normal Gmail password) */
  GMAIL_APP_PASSWORD?: string;
  /** Sender shown to customers. Must be a verified "Send mail as" address in that Gmail account. */
  FROM_EMAIL?: string;
  /** Inbox that receives the leads. Defaults to GMAIL_USER. */
  ADMIN_EMAIL?: string;
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  // Site texts, from [vars] in wrangler.toml
  SITE_NAME?: string;
  SITE_URL?: string;
  SITE_CITY?: string;
  SITE_TAGLINE?: string;
  CONTACT_PERSON?: string;
  WHATSAPP_NUMBER?: string;
  TIMEZONE?: string;
}

interface Context {
  request: Request;
  env: Env;
  waitUntil: (promise: Promise<unknown>) => void;
}

interface Site {
  name: string;
  url: string;
  city: string;
  tagline: string;
  person: string;
  whatsapp: string;
  timezone: string;
}

const respond = (status: number, body: { success: boolean; error?: string }) => Response.json(body, { status });

const e = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const nl2br = (value: string) => value.replace(/\r?\n/g, '<br>');

// Table-based layout + inline CSS on purpose: Gmail/Outlook strip <style> blocks and ignore
// flexbox/grid. Georgia is the serif fallback since Gmail/Outlook usually strip web fonts.
const P = 'font-family:Arial, Helvetica, sans-serif;';
const LABEL = `margin:0 0 6px; ${P} font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:#7A5C68;`;
const ROW = `margin:0 0 4px; ${P} font-size:14px; color:#3D2B34;`;
const BUTTON = (bg: string) =>
  `display:inline-block; background-color:${bg}; color:#ffffff; text-decoration:none; ${P} font-size:14px; font-weight:bold; padding:14px 28px; border-radius:99px; margin:0 6px 10px;`;

const shell = (title: string, body: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
</head>
<body style="margin:0; padding:0; background-color:#FFF9F6; font-family:Georgia, 'Times New Roman', serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFF9F6; padding:32px 16px;">
  <tr>
    <td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; background-color:#FFFFFF; border-radius:18px; overflow:hidden; border:1px solid rgba(249,168,196,0.3);">
${body}
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

const header = (siteName: string, heading: string, sub = '') => `
        <tr>
          <td style="background-color:#E87DA0; background:linear-gradient(135deg,#E87DA0,#F9A8C4); padding:40px 32px; text-align:center;">
            <p style="margin:0; ${P} font-size:11px; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,0.85);">${e(siteName)}</p>
            <h1 style="margin:12px 0 0; font-family:Georgia, 'Times New Roman', serif; font-weight:normal; font-size:28px; color:#ffffff;">${heading}</h1>
            ${sub ? `<p style="margin:6px 0 0; ${P} font-size:12px; color:rgba(255,255,255,0.75);">${sub}</p>` : ''}
          </td>
        </tr>`;

interface Lead {
  name: string;
  email: string;
  phone: string;
  message: string;
  when: string;
}

/** The "beautiful" confirmation email sent to the customer. */
function confirmationEmail(site: Site, lead: Lead) {
  const firstName = lead.name.split(' ')[0] || lead.name;
  const wa = `https://wa.me/${site.whatsapp}`;
  const intro = `Your reservation request has been received. We're so glad you're considering us to help plan your moment in ${site.city} — our team will carefully review your message and reach out to confirm every detail as soon as possible.`;

  const html = shell(
    `Thank you — ${e(site.name)}`,
    `${header(site.name, `Thank You, ${e(firstName)}`)}
        <tr>
          <td style="padding:36px 32px 8px;">
            <p style="margin:0 0 18px; ${P} font-size:15px; line-height:1.7; color:#3D2B34;">${e(intro)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FDE8EE; border-radius:14px;">
              <tr>
                <td style="padding:20px 24px;">
                  <p style="${LABEL}">What you sent</p>
                  <p style="${ROW}"><strong>Name:</strong> ${e(lead.name)}</p>
                  <p style="${ROW}"><strong>Phone:</strong> ${e(lead.phone)}</p>
                  <p style="${ROW} margin:0;"><strong>Message:</strong><br>${nl2br(e(lead.message))}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 40px; text-align:center;">
            <a href="${wa}" style="${BUTTON('#E87DA0')}">Message ${e(site.person)} on WhatsApp</a>
          </td>
        </tr>
        <tr>
          <td style="background-color:#3D2B34; padding:24px 32px; text-align:center;">
            <p style="margin:0; ${P} font-size:12px; color:rgba(255,255,255,0.6);">${e(site.tagline)}</p>
            <p style="margin:6px 0 0; ${P} font-size:11px; color:rgba(255,255,255,0.4);"><a href="${e(site.url)}" style="color:rgba(255,255,255,0.4); text-decoration:underline;">${e(site.url)}</a></p>
          </td>
        </tr>`,
  );

  // A hand-written plain-text part: a near-empty or garbled text part next to rich HTML
  // is a well-known spam signal.
  const text = [
    `Thank you, ${firstName}!`,
    '',
    intro,
    '',
    'What you sent:',
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Message: ${lead.message}`,
    '',
    `Message us on WhatsApp: ${wa}`,
    '',
    site.tagline,
    site.url,
  ].join('\n');

  return { html, text };
}

/** Internal notification sent to the business inbox for each new lead. */
function notificationEmail(site: Site, lead: Lead) {
  const mailto = `mailto:${encodeURIComponent(lead.email)}`;
  const wa = `https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`;
  const intro = `${lead.name} got in touch through the website. Here's what they shared, so you can reach back out at your convenience.`;

  const html = shell(
    `New Website Inquiry — ${e(site.name)}`,
    `${header(site.name, 'New Website Inquiry', e(lead.when))}
        <tr>
          <td style="padding:32px 32px 8px;">
            <p style="margin:0; ${P} font-size:15px; line-height:1.7; color:#3D2B34;">${e(intro)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FDE8EE; border-radius:14px;">
              <tr>
                <td style="padding:20px 24px;">
                  <p style="${LABEL}">Contact Details</p>
                  <p style="${ROW}"><strong>Name:</strong> ${e(lead.name)}</p>
                  <p style="${ROW}"><strong>Email:</strong> ${e(lead.email)}</p>
                  <p style="${ROW} margin:0 0 12px;"><strong>Phone:</strong> ${e(lead.phone)}</p>
                  <p style="${LABEL}">Message</p>
                  <p style="${ROW} margin:0;">${nl2br(e(lead.message))}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 40px; text-align:center;">
            <a href="${mailto}" style="${BUTTON('#E87DA0')}">Reply by Email</a>
            <a href="${wa}" style="${BUTTON('#3D2B34')}">Message on WhatsApp</a>
          </td>
        </tr>`,
  );

  const text = [
    `New Website Inquiry — ${site.name}`,
    lead.when,
    '',
    intro,
    '',
    'Contact Details',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    '',
    'Message',
    lead.message,
  ].join('\n');

  return { html, text };
}

export const onRequestPost = async ({ request, env, waitUntil }: Context): Promise<Response> => {
  // Only accept submissions made from this site's own pages.
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) {
    return respond(403, { success: false, error: 'Forbidden' });
  }

  const user = env.GMAIL_USER?.trim();
  // Google displays app passwords in groups of four; the spaces are not part of the password.
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!user || !pass) {
    console.error('GMAIL_USER or GMAIL_APP_PASSWORD is not set');
    return respond(500, { success: false, error: 'Server mail configuration is incomplete' });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return respond(400, { success: false, error: 'Invalid request body.' });
  }
  if (!data || typeof data !== 'object') return respond(400, { success: false, error: 'Invalid request body.' });

  const field = (key: string, max: number) => {
    const value = data[key];
    return typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, max) : '';
  };
  const line = (key: string, max: number) => field(key, max).replace(/\s+/g, ' ');

  // Honeypot: bots fill every field, including this hidden one. Pretend to succeed
  // without sending anything so they don't learn to avoid it.
  if (field('website', 200)) return respond(200, { success: true });

  const name = line('name', 100);
  const email = line('email', 190);
  const phone = line('phone', 30);
  const message = field('message', 2000);

  const errors: string[] = [];
  if (!name) errors.push('name');
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) errors.push('email');
  if (!/^\+?[0-9\s().-]{6,20}$/.test(phone)) errors.push('phone');
  if (errors.length) {
    return respond(422, { success: false, error: `Please check the following fields: ${errors.join(', ')}.` });
  }

  const site: Site = {
    name: env.SITE_NAME || 'Proposal Packages',
    url: env.SITE_URL || new URL(request.url).origin,
    city: env.SITE_CITY || 'the city',
    tagline: env.SITE_TAGLINE || 'Luxury proposal & romantic event planning.',
    person: env.CONTACT_PERSON || 'us',
    whatsapp: (env.WHATSAPP_NUMBER || '').replace(/[^0-9]/g, ''),
    timezone: env.TIMEZONE || 'UTC',
  };

  let when: string;
  try {
    when = new Date().toLocaleString('en-GB', { timeZone: site.timezone, dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    when = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  }
  const lead: Lead = { name, email, phone, message: message || '—', when };

  // Implicit TLS only (port 465): the connection is encrypted from the start by Cloudflare.
  const host = env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    // Nodemailer's own networking does not work on Cloudflare (its DNS lookup drops every
    // address, and node:tls never connects), so it gets a socket from Cloudflare's own API.
    getSocket: (_options: unknown, callback: (err: Error | null, socketOptions?: object) => void) => {
      let socket: CloudflareSocketStream;
      try {
        socket = new CloudflareSocketStream(host, port);
      } catch (error) {
        callback(error as Error);
        return;
      }
      socket.opened.then(
        () => callback(null, { connection: socket, secured: true }),
        (error: Error) => {
          socket.destroy();
          callback(error);
        },
      );
    },
  });

  const from = { name: site.name, address: env.FROM_EMAIL?.trim() || user };
  const adminEmail = env.ADMIN_EMAIL?.trim() || user;

  // 1. Notify the business inbox (awaited: this is the lead).
  try {
    const mail = notificationEmail(site, lead);
    await transporter.sendMail({
      from,
      to: adminEmail,
      replyTo: { name, address: email },
      subject: `New website inquiry from ${name}`,
      ...mail,
    });
  } catch (error) {
    console.error('Inquiry email failed:', error);
    return respond(502, { success: false, error: 'We could not send your message right now. Please try WhatsApp instead.' });
  }

  // 2. Confirm to the customer, after the response. The team already has the lead,
  //    so a failure here is only logged.
  const confirmation = confirmationEmail(site, lead);
  waitUntil(
    transporter
      .sendMail({
        from,
        to: { name, address: email },
        replyTo: from,
        subject: `We received your request — ${site.name}`,
        ...confirmation,
      })
      .catch((error: unknown) => console.error('Confirmation email failed:', error)),
  );

  return respond(200, { success: true });
};
