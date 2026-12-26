import PageFrame from "@/components/PageFrame";
import { faq } from "@/data/site";

export const metadata = {
  title: "FAQs · SipNShow",
  description: "Answers about the 500 ml carton, seed packet, advertising and pilot availability.",
};

export default function Questions() {
  return (
    <PageFrame title="Frequently asked questions" intro="Have another question about the carton or pilot?" action={["Contact us", "/contact"]}>
      <section className="resource-list">
        {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </PageFrame>
  );
}
