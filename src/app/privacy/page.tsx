import type { Metadata } from "next";
import { SITE, baseUrl } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Red Apple Mobile Repair handles repair enquiries, CRM records, AI chat, optional photo analysis and voice input.",
  alternates: { canonical: `${baseUrl}/privacy` },
};

const UPDATED = "8 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <h1 className="mb-2 font-apple text-4xl font-extrabold tracking-tight text-[var(--text)]">Privacy Policy</h1>
        <p className="mb-10 text-sm text-[var(--text-muted)]">Last updated: {UPDATED}</p>
        <div className="legal">
          <h2>Our approach</h2>
          <p>We collect the information needed to respond to an enquiry, arrange a pickup, complete a repair and support the warranty. We do not sell personal data and we never ask for a device passcode, Apple ID password, OTP, UPI PIN or payment-card credentials.</p>

          <h2>What we collect</h2>
          <ul>
            <li>Contact details you provide, such as name, phone number and email.</li>
            <li>Device and service details, such as model, reported fault, repair estimate and photos you choose to attach.</li>
            <li>Pickup details you submit, including name, phone number, pickup address, area and pincode.</li>
            <li>Campaign attribution such as UTM parameters or advertising click IDs when they are present on a submitted estimate or pickup request.</li>
            <li>Technical request and security information processed by our hosting and service providers.</li>
          </ul>

          <h2>AI repair assistant</h2>
          <p>When you use Red Apple AI Bench, the message you submit and a limited amount of recent conversation context are sent securely to Google Gemini to generate a reply. Chat context stays in the active page session; this website does not save the chat transcript to local storage or to the repair CRM. The context is cleared when the page session ends.</p>
          <p>Optional photo analysis is enabled only after you select the photo-sharing consent box and send the message. Photos are resized and re-encoded in your browser before submission, which removes embedded EXIF metadata. The image is sent to Google Gemini for that analysis and is not stored in Red Apple’s CRM. The current integration uses Google’s free-tier processing; under Google’s applicable terms, prompts and images may be used to improve Google products and may be reviewed by human reviewers. Google may retain data under its terms. Photograph the device only and do not include people, identity documents, private messages, serial numbers, passcodes, Apple IDs, OTPs, payment PINs or other sensitive information.</p>
          <p>Optional voice input uses your browser’s speech-recognition feature. Your browser or its speech provider may process the audio under the settings and terms of that browser service. This website does not upload microphone audio to Red Apple’s API or store voice recordings. Dictated text is sent to the AI assistant only after you review it and tap Ask AI. Read-aloud uses your device or browser speech-synthesis feature.</p>

          <h2>Estimate and pickup requests</h2>
          <p>When you submit an estimate or pickup request, the contact and service details are sent to our CRM database so the team can follow up. Pickup requests include the details you enter and an idempotency reference to avoid duplicate lead records. A pickup time is not booked until the team confirms it with you. If you choose WhatsApp, a message draft is opened for you to review and send; this website does not send the WhatsApp message automatically.</p>

          <h2>Why we use the information</h2>
          <ul>
            <li>To prepare an accurate repair estimate and respond to your enquiry.</li>
            <li>To arrange and confirm pickup, repair and handover.</li>
            <li>To maintain repair records and honour covered warranty claims.</li>
            <li>To protect the website, prevent abuse and understand demand from submitted enquiries.</li>
          </ul>

          <h2>Who we share it with</h2>
          <p>We do not sell your data. Information is shared only with services needed to provide the action you choose: Vercel for website hosting, Supabase for CRM/database storage, Google Gemini when you use the AI assistant, and WhatsApp if you choose to open and send a WhatsApp message. GA4, Meta Pixel and Bing UET are not currently configured in production. If non-essential analytics or advertising tags are enabled later, they should be presented with a consent choice before they run.</p>

          <h2>How long we keep it</h2>
          <p>Repair and warranty records are retained for the period needed to support warranty service, accounting, dispute handling and applicable legal obligations. Enquiry and pickup lead details are retained while needed to respond and operate the service. Contact us to request access, correction or deletion; some records may need to be retained while a warranty, accounting or legal obligation remains. This website does not run an automatic deletion job for CRM records.</p>

          <h2>Your rights</h2>
          <p>Under India’s Digital Personal Data Protection Act, 2023, you can ask us to show you what we hold, correct it or delete information where applicable. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will respond within 30 days.</p>

          <h2>Local storage and analytics</h2>
          <p>This website uses local storage for your appearance preference and limited app-install or attribution state. It does not store AI chat transcripts there. No non-essential advertising or analytics tags currently load by default.</p>

          <h2>Security</h2>
          <p>Your device is never accessed without your permission. We do not ask for your passcode, Apple ID password or account credentials. If anyone claiming to be us asks for those, it is not us.</p>

          <h2>Contact</h2>
          <p>{SITE.legalName}, {SITE.address}. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
