import ContentPage from "@/components/ContentPage";

export const metadata = {
  title: "Privacy Policy | Rock Identifier",
  description:
    "Learn what information the Rock Identifier website processes, how it is used, and the choices available to you.",
};

const sections = [
  {
    title: "1. About this policy",
    paragraphs: [
      "This Privacy Policy explains how the Rock Identifier website and its contact form handle information. The website introduces a rock and gemstone identification app and provides a way to contact the team. This policy applies to information submitted through this website; services supplied by Apple or the mobile app may have separate privacy terms.",
      "The contact details currently published on the website are akash@devsrank.com, +92 (300) 1234 968, and Office #112, 2nd Floor Kohinoor Plaza 1, Faisalabad, Punjab, Pakistan.",
    ],
  },
  {
    title: "2. Information you provide",
    paragraphs: [
      "If you use the contact form, the website asks for your name, email address, phone number, and message. Please provide only information needed for your enquiry and avoid including passwords, payment-card details, government identification numbers, or other sensitive information.",
      "The form also uses a visual security check. Its randomly generated code and challenge identifier are held temporarily in the running server process to verify the submission. A challenge expires after 10 minutes, is limited to five incorrect attempts, and is removed when used for a successful submission.",
    ],
  },
  {
    title: "3. How information is used",
    paragraphs: [
      "Form details are used to understand and respond to your enquiry, follow up if needed, and protect the form from automated or abusive submissions. The website sends the completed form to the email account configured for Rock Identifier using Gmail SMTP. The message includes the submitted details and submission time; your email address is used as the reply-to address.",
      "The website application does not currently save contact messages to its own database. The email may remain in the receiving mailbox and related backups according to that account's retention and deletion settings. The website's hosting provider may also process ordinary technical request logs to operate and secure the service.",
    ],
  },
  {
    title: "4. Service providers and sharing",
    paragraphs: [
      "Information is shared only as needed to provide the website and handle your enquiry: with the website hosting provider and the email service used to deliver the form. Those providers process information under their own terms and privacy policies. We do not sell your contact form information.",
      "Information may also be disclosed where required by law, to respond to valid legal requests, or to protect the rights, safety, and security of users and the service.",
    ],
  },
  {
    title: "5. Cookies, analytics, and the mobile app",
    paragraphs: [
      "The website code does not currently implement advertising or analytics tracking cookies or user accounts. The hosting platform or essential site functionality may still use technical storage or process connection data. If these practices change, this policy should be updated.",
      "If you download or use the Rock Identifier mobile app, app permissions, diagnostics, and any information processed by app-store or app-service providers may be covered by separate notices and platform policies. Linking to the App Store does not mean Apple is responsible for this website.",
    ],
  },
  {
    title: "6. Retention and security",
    paragraphs: [
      "CAPTCHA challenges are temporary and expire after 10 minutes. Contact messages are delivered by email rather than saved in an application database; copies may persist in the receiving mailbox, mail backups, or hosting logs for periods controlled by the relevant provider and account settings.",
      "Reasonable technical and organizational measures are used to protect information, but no internet transmission or storage system can be guaranteed completely secure. Please do not send confidential information through the contact form.",
    ],
  },
  {
    title: "7. Your choices and privacy questions",
    paragraphs: [
      "Depending on your location and applicable law, you may be able to request access to, correction of, or deletion of personal information you submitted. Contact us using the details above and describe your request. We may need to verify your identity and may retain information where a legal or legitimate operational reason applies.",
      "Information may be processed in the country where the website host or email provider operates. By submitting the form, you understand that those service providers may process information in accordance with their own policies and applicable law.",
    ],
  },
  {
    title: "8. Children and policy updates",
    paragraphs: [
      "This website and contact form are not designed to collect personal information from children. If you believe a child has sent personal information through the form, please contact us so we can review the request.",
      "This policy may be updated when the website or its data practices change. The date at the top indicates when this version was last revised. Material changes will be reflected on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      title="Privacy Policy"
      intro="Your privacy matters. This page explains what information the Rock Identifier website handles when you browse the site or send us a message."
      updated="December 17, 2026"
      sections={sections}
    />
  );
}
