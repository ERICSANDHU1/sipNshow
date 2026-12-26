import PageFrame from "@/components/PageFrame";
import { SimpleContact } from "@/components/Campaign";

export const metadata = {
  description: "Ask a question, request a sample, or tell us where you want to run a pilot.",
  title: "Contact SipNShow"
};

export default function ContactPage() {
  return (
    <PageFrame title="Contact us." intro="Ask a question, request a sample, or tell us where you want to run a pilot.">
      <SimpleContact />
    </PageFrame>
  );
}
