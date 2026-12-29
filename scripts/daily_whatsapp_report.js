/**
 * SisuLearn 10 — Automated Daily WhatsApp Report Script
 *
 * Schedule: Daily at 8:30 PM Asia/Colombo (15:00 UTC)
 * Target Phone: +94712500564 (override via WHATSAPP_PHONE env var)
 *
 * Supports:
 *   1) CallMeBot Free WhatsApp API (WHATSAPP_PROVIDER=callmebot)
 *   2) Meta WhatsApp Cloud API (WHATSAPP_PROVIDER=meta)
 *
 * Usage (Cron / Cloud Run Job / GitHub Actions):
 *   node scripts/daily_whatsapp_report.js
 *
 * Required Environment Variables:
 *   FIREBASE_PROJECT_ID        (e.g. gen-lang-client-0935230931)
 *   FIRESTORE_DATABASE_ID      (e.g. ai-studio-50f2cb5b-1882-4d96-813d-1cbbc7cc7eea)
 *   STUDENT_UID                (Firebase Auth UID of the student)
 *   GOOGLE_APPLICATION_CREDENTIALS (path to service account JSON when self-hosted)
 *   WHATSAPP_PHONE             (defaults to +94712500564)
 *   WHATSAPP_PROVIDER          ("callmebot" | "meta")
 *   CALLMEBOT_API_KEY          (from CallMeBot WhatsApp registration)
 *   META_WHATSAPP_TOKEN        (Meta Graph API permanent token)
 *   META_PHONE_NUMBER_ID       (Meta WhatsApp Business Phone Number ID)
 */

const DEFAULT_WHATSAPP_PHONE = '+94712500564';

/**
 * Formats a clean Sinhala daily summary message for the parent.
 */
function formatSinhalaReport(metrics) {
  const dateLabel = metrics.date || new Date().toISOString().slice(0, 10);
  const lines = [
    `📘 *SisuLearn 10 — දෛනික ප්‍රගති වාර්තාව*`,
    `📅 දිනය: ${dateLabel}`,
    ``,
    `⏱ අධ්‍යයන කාලය: *${metrics.studyMinutes} මිනිත්තු*`,
    `✅ සම්පූර්ණ කළ පාඩම්: *${metrics.lessonsCompleted}*`,
    `📝 ප්‍රශ්නාවලි ලකුණු සාමාන්‍යය: *${metrics.quizScore}%*`,
    `🔥 අඛණ්ඩ දින (Streak): *${metrics.streak} දින*`,
    `📌 වැඩි අවධානයක් අවශ්‍ය විෂයය: *${metrics.weakestSubject}*`,
    ``,
    `හෙට දිනයේත් කෙටි ඉලක්ක සම්පූර්ණ කිරීමට දරුවාට දිරිමත් කරමු! 🌟`,
  ];
  return lines.join('\n');
}

/**
 * Sends message via free CallMeBot WhatsApp API.
 */
async function sendViaCallMeBot(phone, message) {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!apiKey) {
    throw new Error('Missing CALLMEBOT_API_KEY environment variable.');
  }
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const url =
    `https://api.callmebot.com/whatsapp.php` +
    `?phone=${encodeURIComponent(cleanPhone)}` +
    `&text=${encodeURIComponent(message)}` +
    `&apikey=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`CallMeBot API failed (${res.status}): ${await res.text()}`);
  }
  return res.text();
}

/**
 * Sends message via Meta WhatsApp Cloud API (v21.0).
 */
async function sendViaMetaCloudAPI(phone, message) {
  const token = process.env.META_WHATSAPP_TOKEN;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    throw new Error('Missing META_WHATSAPP_TOKEN or META_PHONE_NUMBER_ID.');
  }
  const recipient = phone.replace(/[^0-9]/g, '');
  const url = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: recipient,
      type: 'text',
      text: { body: message },
    }),
  });

  if (!res.ok) {
    throw new Error(`Meta WhatsApp API failed (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

/**
 * Reads today's metrics document from Firestore via firebase-admin.
 * Note: Requires a user-owned Firebase project with service-account IAM.
 */
async function fetchDailyMetrics(studentUid, dateId) {
  const { initializeApp, applicationDefault, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');

  if (!getApps().length) {
    initializeApp({
      credential: applicationDefault(),
      projectId: process.env.FIREBASE_PROJECT_ID || 'gen-lang-client-0935230931',
    });
  }

  const databaseId =
    process.env.FIRESTORE_DATABASE_ID || 'ai-studio-50f2cb5b-1882-4d96-813d-1cbbc7cc7eea';
  const db = getFirestore(databaseId);

  const docRef = db.collection('users').doc(studentUid).collection('dailyMetrics').doc(dateId);
  const snap = await docRef.get();

  if (!snap.exists) {
    return {
      date: dateId,
      studyMinutes: 0,
      lessonsCompleted: 0,
      quizScore: 0,
      streak: 0,
      weakestSubject: 'අද පාඩම් ආරම්භ කර නැත',
    };
  }
  return snap.data();
}

/**
 * Entry point for cron / Node.js / Google Cloud Functions.
 */
export async function runDailyWhatsAppReport(options = {}) {
  const phone = options.phone || process.env.WHATSAPP_PHONE || DEFAULT_WHATSAPP_PHONE;
  const provider = (options.provider || process.env.WHATSAPP_PROVIDER || 'callmebot').toLowerCase();
  const studentUid = options.studentUid || process.env.STUDENT_UID;
  const dateId =
    options.dateId ||
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());

  if (!studentUid && !options.metrics) {
    throw new Error('Provide STUDENT_UID env var (or options.metrics for dry-run).');
  }

  const metrics = options.metrics || (await fetchDailyMetrics(studentUid, dateId));
  const message = formatSinhalaReport({ ...metrics, date: dateId });

  if (options.dryRun) {
    console.log('[DRY RUN] To:', phone, '\n' + message);
    return { phone, message, sent: false };
  }

  const result =
    provider === 'meta'
      ? await sendViaMetaCloudAPI(phone, message)
      : await sendViaCallMeBot(phone, message);

  console.log(`Daily Sinhala WhatsApp report sent to ${phone} via ${provider}.`);
  return { phone, message, sent: true, result };
}

// Direct CLI execution
if (import.meta.url === `file://${process.argv[1]}`) {
  const dryRun = process.argv.includes('--dry-run');
  runDailyWhatsAppReport({
    dryRun,
    metrics: dryRun
      ? {
          date: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date()),
          studyMinutes: 48,
          lessonsCompleted: 6,
          quizScore: 84,
          streak: 7,
          weakestSubject: 'ගණිතය (Mathematics)',
        }
      : undefined,
  }).catch((err) => {
    console.error('Failed to send daily WhatsApp report:', err.message);
    process.exit(1);
  });
}

export { formatSinhalaReport, sendViaCallMeBot, sendViaMetaCloudAPI };
