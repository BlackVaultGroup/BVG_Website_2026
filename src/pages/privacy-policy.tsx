import { LegalPage } from "@/components/legal/legal-page"

const SECTIONS: { h: string; body: string[] }[] = [
  {
    h: "Who We Are",
    body: [
      'BlackVault Group LLC (\u201cBlackVault Group,\u201d \u201cwe,\u201d \u201cus\u201d) operates blackvaultgroupllc.com. We design and deploy operational AI systems for small and mid-size businesses. This policy explains what information we collect through this website, how we use it, and the choices you have.',
    ],
  },
  {
    h: "Information We Collect",
    body: [
      "When you submit our strategy call request form, we collect the information you provide: your full name, business name, email address, phone number (optional), company size, area of interest, and any notes you include.",
      "Like most websites, our hosting infrastructure may automatically log basic technical information such as IP address, browser type, and pages visited. We do not use advertising cookies or cross-site tracking.",
      "After your request is saved, you may use an embedded Cal.com calendar to choose a meeting time. We pass your name and email address to Cal.com to prefill its required booking fields. Cal.com may also process your selected time zone, appointment details, IP address, browser information, and other technical data needed to provide the booking experience.",
    ],
  },
  {
    h: "How We Use Your Information",
    body: [
      "We use the information you submit to respond to your inquiry, schedule and prepare for consultations, deliver services you request, and maintain our business records. We do not sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    h: "Where Your Information Is Stored",
    body: [
      "Form submissions are stored in our database, hosted by Supabase. Scheduled appointment information is processed and stored by Cal.com. The Cal.com embed is loaded only after a successful form submission; opening it may allow Cal.com to use cookies or similar browser storage needed for preferences, security, session handling, and the booking service. Our website fonts are delivered by Google Fonts, which may log the IP address of requests as part of serving those files. We use these service providers to operate this website and our business.",
    ],
  },
  {
    h: "Data Retention",
    body: [
      "We retain inquiry information for as long as needed to respond to you and maintain our business records. You may request deletion of your information at any time using the contact below, and we will honor the request unless we are required to keep the information for legal or accounting purposes.",
    ],
  },
  {
    h: "Your Rights",
    body: [
      "You may request access to, correction of, or deletion of the personal information we hold about you. To make a request, email us at karsten@blackvaultgroupllc.com and we will respond within a reasonable timeframe.",
    ],
  },
  {
    h: "Confidentiality of Client Engagements",
    body: [
      "Client engagements are covered by mutual non-disclosure agreements before any business information is shared. We never use client data to train AI models and never share it with third parties outside the tools required to deliver the engagement.",
    ],
  },
  {
    h: "Children's Privacy",
    body: [
      "This website is intended for business audiences and is not directed to children under 13. We do not knowingly collect personal information from children.",
    ],
  },
  {
    h: "Changes to This Policy",
    body: [
      "We may update this policy from time to time. The effective date below reflects the latest revision. Material changes will be posted on this page.",
    ],
  },
  {
    h: "Contact",
    body: [
      "BlackVault Group LLC — karsten@blackvaultgroupllc.com",
    ],
  },
]

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      name="Privacy Policy"
      path="/privacy-policy"
      description="Read how BlackVault Group LLC describes website inquiries, scheduling information, service providers, data handling, and privacy choices."
      schemaDescription="BlackVault Group LLC website privacy information."
      effective="Effective August 19, 2026"
      sections={SECTIONS}
    />
  )
}
