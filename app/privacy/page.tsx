import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <Link href="/" className="legal-back">← Back to Waymark</Link>
      <p className="eyebrow"><span />Website information</p>
      <h1>Privacy policy</h1>
      <p className="legal-updated">Template policy — review and adapt before publishing.</p>
      <h2>Information you share</h2>
      <p>When you submit a quote request or enquiry, we collect the details you enter, such as your name, contact information and shipment requirements. Please do not include sensitive personal information in the message field.</p>
      <h2>How information is used</h2>
      <p>Enquiry information is used to respond to your request, assess transport requirements and coordinate relevant business communications. Where configured, submissions are stored in the company database and an email notification is sent to the designated company address.</p>
      <h2>Retention and your choices</h2>
      <p>Set an appropriate retention period and contact route for data requests before launch. To ask about a submission, contact the company using its verified contact details.</p>
      <h2>Updates</h2>
      <p>This draft must be adapted to the operating company, its legal jurisdiction, service providers and applicable privacy requirements before it is relied on.</p>
    </main>
  );
}
