import PageFrame from "@/components/PageFrame";
import { SimpleContact } from "@/components/Campaign";

export const metadata = {
  description: "Share what you are planning and we will prepare the right next step for your campaign or pilot.",
  title: "Get a quote · SipNShow"
};

export default function QuotePage() {
  return (
    <PageFrame title="Get a quote." intro="Share what you are planning and we will prepare the right next step for your campaign or pilot.">
      <SimpleContact quote />
    </PageFrame>
  );
}
