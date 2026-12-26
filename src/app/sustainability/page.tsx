import PageFrame from "@/components/PageFrame";
import { RouteCards } from "@/components/RouteContent";

export const metadata = {
  description: "The seed component is a concept for what can happen after use. Research goals are kept distinct from the current prototype.",
  title: "Sustainability · SipNShow"
};

export default function SustainabilityPage() {
  return <PageFrame title="Last sip. First leaf." action={["How it works","/product/how-it-works"]} intro="The seed component is a concept for what can happen after use. Research goals are kept distinct from the current prototype.">
    <section className="route-section"><RouteCards items={[
      { title: "Seed component", text: "Remove the seed component, not the whole carton, and follow the planting instructions." },
      { title: "Materials research", text: "Agricultural waste and lower-plastic options are research directions, not current product claims." },
      { title: "Honest pilot learning", text: "We will test materials, use conditions and local guidance before making stronger claims." },
    ]} /></section>
  </PageFrame>;
}
