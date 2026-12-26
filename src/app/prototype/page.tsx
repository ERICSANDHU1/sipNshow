import { FeatureStrip } from "@/components/RouteContent";
import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import Showcase from "@/components/Showcase";

export const metadata = {
  description: "Explore the carton form, printed panels and the product-led experience behind the SipNShow pilot.",
  title: "SipNShow prototype"
};

export default function PrototypePage() {
  return (
    <PageFrame title="See the prototype." intro="Explore the carton form, printed panels and the product-led experience behind the SipNShow pilot.">
      <section className="route-experience">
        <Showcase standalone>
          <p>Rotate the carton to explore its panels, cap and campaign surface.</p>
          <Link className="pill" href="/design-your-carton">Design your carton</Link>
        </Showcase>
        <FeatureStrip />
      </section>
    </PageFrame>
  );
}
