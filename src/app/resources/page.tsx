import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import { faq } from "@/data/site";

export const metadata = {
  description: "Find clear context on the prototype, advertising model, seed component and pilot plans.",
  title: "Resources · SipNShow"
};

export default function ResourcesPage() {
  return <PageFrame title="Guides and FAQs." action={["Field notes","/resources/field-notes"]} intro="Find clear context on the prototype, advertising model, seed component and pilot plans.">
    <section className="route-section resource-list">
      <h2>Planning a pilot</h2>
      <p>Start with the venue, expected attendance and dates. Decide what someone should see after scanning the carton, then test the link on a phone before approving artwork.</p>
      <Link className="route-link" href="/resources/faqs">All frequently asked questions ↗</Link>
      {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
  </PageFrame>;
}
