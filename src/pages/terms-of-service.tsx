import { LegalPage } from "@/components/legal/legal-page"

const SECTIONS: { h: string; body: string[] }[] = [
  {
    h: "Acceptance of These Terms",
    body: [
      'By accessing blackvaultgroupllc.com (the \u201cSite\u201d), you agree to these Terms of Service. If you do not agree, please do not use the Site. BlackVault Group LLC (\u201cBlackVault Group,\u201d \u201cwe,\u201d \u201cus\u201d) may update these terms from time to time; continued use of the Site after changes are posted constitutes acceptance.',
    ],
  },
  {
    h: "The Site Is Informational",
    body: [
      "Content on this Site describes our services and approach. It is provided for general information only and does not constitute business, legal, financial, or technical advice. Submitting our contact form or scheduling a call does not create a client relationship.",
    ],
  },
  {
    h: "Client Engagements",
    body: [
      "All consulting and build engagements are governed by a separate written agreement (such as a proposal, statement of work, or services agreement) signed by both parties. If there is any conflict between these Terms and a signed engagement agreement, the engagement agreement controls.",
    ],
  },
  {
    h: "Intellectual Property",
    body: [
      "The Site and its content — including text, design, graphics, and branding — are owned by BlackVault Group LLC and protected by applicable intellectual property laws. You may not copy, reproduce, or distribute Site content for commercial purposes without our written permission.",
    ],
  },
  {
    h: "Disclaimer of Warranties",
    body: [
      'The Site is provided on an \u201cas is\u201d and \u201cas available\u201d basis without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Site will be uninterrupted or error-free.',
    ],
  },
  {
    h: "Limitation of Liability",
    body: [
      "To the maximum extent permitted by law, BlackVault Group LLC will not be liable for any indirect, incidental, consequential, special, or punitive damages arising from your use of the Site. Our total liability arising from use of the Site will not exceed one hundred US dollars ($100). Liability arising from client engagements is addressed in the applicable engagement agreement.",
    ],
  },
  {
    h: "Third-Party Links and Services",
    body: [
      "The Site may reference or link to third-party websites and services. We are not responsible for their content, policies, or practices.",
    ],
  },
  {
    h: "Governing Law",
    body: [
      "These Terms are governed by the laws of the Commonwealth of Virginia, without regard to conflict-of-law principles. Any dispute arising from these Terms or the Site will be brought in the state or federal courts located in Virginia.",
    ],
  },
  {
    h: "Contact",
    body: [
      "Questions about these Terms can be sent to karsten@blackvaultgroupllc.com.",
    ],
  },
]

export function TermsOfServicePage() {
  return (
    <LegalPage
      name="Terms of Service"
      path="/terms-of-service"
      description="Review the terms that govern use of the BlackVault Group LLC website and its general informational content."
      schemaDescription="Terms governing use of the BlackVault Group LLC website."
      effective="Effective July 5, 2026"
      sections={SECTIONS}
    />
  )
}
