import PageFrame from "@/components/PageFrame";
import { RouteCards } from "@/components/RouteContent";

export const metadata = {
  description: "SipNShow is preparing its first commercial pilot in Delhi NCR with a product-led water carton concept.",
  title: "About SipNShow"
};

export default function AboutPage() {
  return <PageFrame title="About SipNShow." action={["Discuss the pilot","/contact"]} intro="SipNShow is preparing its first commercial pilot in Delhi NCR with a product-led water carton concept.">
    <section className="route-section"><RouteCards items={[
      { title: "Our mission", text: "Make everyday drinking water a useful, memorable surface for brands and people." },
      { title: "Where we are", text: "The prototype and seed concept have been tested; distribution and commercial availability are still being prepared." },
      { title: "Our vision", text: "We want a student buying water to pay less because a sponsor helped cover the packaging cost. The Delhi NCR pilot will test whether this works for venues and advertisers too." },
    ]} /></section>
  </PageFrame>;
}
