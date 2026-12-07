import Link from "next/link";

export default function Terms() {
  return (
    <main className="legal-page">
      <Link href="/" className="legal-back">← Back to Waymark</Link>
      <p className="eyebrow"><span />Website information</p>
      <h1>Terms & conditions</h1>
      <p className="legal-updated">Template terms — review and adapt before publishing.</p>
      <h2>Website information</h2>
      <p>Information on this website is provided to introduce transport and logistics services. Service availability, routing, timing and operating requirements are confirmed individually with the company.</p>
      <h2>Quote requests</h2>
      <p>A quote request is an enquiry, not a confirmed booking or contract. Any transport engagement is subject to a separate written confirmation and the applicable service terms.</p>
      <h2>Accuracy and responsibility</h2>
      <p>Customers should provide accurate shipment and contact details. The company’s final service terms, liability provisions and governing law should be stated in a reviewed agreement before transport is booked.</p>
      <h2>Before launch</h2>
      <p>This draft is not legal advice. Replace it with terms reviewed for the operating company and the jurisdictions in which it provides services.</p>
    </main>
  );
}
