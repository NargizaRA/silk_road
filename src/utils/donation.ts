import QRCode from 'qrcode';
import { DONATION_CONFIG } from '@/data/donationConfig';
import type { DonationSettings } from '@/types/cms';
import type { Language } from '@/types/navigation';

/**
 * Generates a short unique reference code for Verwendungszweck (e.g. SR-2026-4821).
 */
export function generateDonationReference(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SR-${year}-${num}`;
}

/**
 * Builds an official European Payments Council (EPC069-12 / GiroCode) SEPA Credit Transfer payload.
 */
export function buildEpcQrPayload(options: {
  amountEur: number | null;
  reference: string;
  config?: DonationSettings;
}): string {
  const cfg = options.config ?? DONATION_CONFIG;
  const cleanIban = cfg.iban.replace(/\s+/g, '');
  const cleanBic = cfg.bic.replace(/\s+/g, '');
  const amountLine =
    options.amountEur && options.amountEur > 0 ? `EUR${options.amountEur.toFixed(2)}` : '';

  const lines = [
    'BCD',
    '002',
    '1',
    'SCT',
    cleanBic,
    cfg.recipient.slice(0, 70),
    cleanIban,
    amountLine,
    'CHAR',
    '',
    options.reference.slice(0, 140),
  ];

  return lines.join('\n');
}

/**
 * Renders the EPC GiroCode QR as an inline SVG string locally in the browser (no external API calls).
 */
export async function generateGiroCodeSvg(options: {
  amountEur: number | null;
  reference: string;
  config?: DonationSettings;
}): Promise<string> {
  const payload = buildEpcQrPayload(options);
  return QRCode.toString(payload, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 1,
    color: {
      dark: '#263D62',
      light: '#FAF6EC',
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Opens a clean, printable "Vereinfachter Spendennachweis (bis 300 €)" document (§ 50 Abs. 4 EStDV)
 * so the donor can print or save it as PDF locally with zero external services.
 */
export function openSimplifiedReceiptPrintView(
  lang: Language,
  amountEur: number | null,
  config: DonationSettings = DONATION_CONFIG,
): void {
  const win = window.open('', '_blank', 'noopener,noreferrer,width=820,height=920');
  if (!win) return;

  const today = new Date().toLocaleDateString(
    lang === 'de' ? 'de-DE' : lang === 'ru' ? 'ru-RU' : 'en-GB',
  );
  const taxNotice =
    lang === 'de' ? config.taxNoticeDe : lang === 'ru' ? config.taxNoticeRu : config.taxNoticeEn;

  const limitStr = `${config.simplifiedReceiptLimitEur.toFixed(2).replace('.', ',')} EUR`;
  const amountText =
    amountEur && amountEur > 0
      ? `${amountEur.toFixed(2).replace('.', ',')} EUR`
      : `bis ${limitStr}`;

  const html = `<!doctype html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <title>Vereinfachter Spendennachweis — ${escapeHtml(config.recipient)}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #263D62;
      background: #FAF6EC;
      margin: 0;
      padding: 40px;
      line-height: 1.6;
    }
    .sheet {
      max-width: 720px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #c2c3aa;
      padding: 40px 44px;
    }
    .eyebrow {
      font-size: 11px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #65734B;
      font-weight: 700;
      margin: 0 0 8px;
    }
    h1 {
      font-size: 26px;
      margin: 0 0 6px;
      color: #263D62;
    }
    .subtitle {
      font-size: 13px;
      color: #556275;
      margin: 0 0 28px;
    }
    .box {
      background: #FAF6EC;
      border-left: 3px solid #65734B;
      padding: 16px 20px;
      margin: 20px 0;
      font-size: 14px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    td {
      padding: 8px 0;
      border-bottom: 1px solid #e5e5d8;
      vertical-align: top;
    }
    td:first-child {
      width: 38%;
      font-weight: 600;
      color: #263D62;
    }
    .note {
      font-size: 12px;
      color: #4f5c6e;
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid #c2c3aa;
    }
    .actions {
      margin-top: 28px;
      display: flex;
      gap: 12px;
    }
    button {
      background: #65734B;
      color: #fff;
      border: none;
      padding: 12px 22px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { border: none; padding: 0; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <p class="eyebrow">${escapeHtml(config.recipient)}</p>
    <h1>Vereinfachter Spendennachweis</h1>
    <p class="subtitle">Nachweis für Zuwendungen bis ${escapeHtml(limitStr)} gemäß § 50 Abs. 4 Satz 1 Nr. 2 EStDV</p>

    <p style="font-size:14px;">
      Für Spenden bis einschließlich <strong>${escapeHtml(limitStr)}</strong> genügt gegenüber dem Finanzamt der vereinfachte Zuwendungsnachweis.
      Bitte reichen Sie diesen Beleg gemeinsam mit Ihrem Kontoauszug (Buchungsbestätigung der Bank) bei Ihrer Steuererklärung ein.
    </p>

    <table>
      <tr><td>Empfänger</td><td>${escapeHtml(config.recipient)}</td></tr>
      <tr><td>IBAN</td><td>${escapeHtml(config.iban)}</td></tr>
      <tr><td>BIC</td><td>${escapeHtml(config.bic)}</td></tr>
      <tr><td>Spendenbetrag (Richtwert)</td><td>${escapeHtml(amountText)}</td></tr>
      <tr><td>Ausstellungsdatum Beleg</td><td>${escapeHtml(today)}</td></tr>
    </table>

    <div class="box">
      <strong>Hinweis zur Gemeinnützigkeit / Steuerbegünstigung:</strong><br />
      ${escapeHtml(taxNotice)}
    </div>

    <p class="note">
      Dieser vereinfachte Nachweis ist ausschließlich in Verbindung mit dem entsprechenden Zahlungsbeleg (Kontoauszug oder PC-Ausdruck beim Online-Banking) gültig.
    </p>

    <div class="actions">
      <button onclick="window.print()">Als PDF speichern / Drucken</button>
    </div>
  </div>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}
