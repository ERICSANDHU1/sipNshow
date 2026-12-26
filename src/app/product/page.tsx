import PageFrame from "@/components/PageFrame";
import { FeatureStrip, RouteCards } from "@/components/RouteContent";

export const metadata = {
  description: "A 500 ml paper-based carton concept built for drinking water, printed brand panels and a memorable everyday experience.",
  title: "Product · SipNShow"
};

export default function ProductPage() {
  return (
    <PageFrame title="The 500 ml carton." action={["See the prototype","/prototype"]} intro="A 500 ml paper-based carton concept built for drinking water, printed brand panels and a memorable everyday experience.">
      <section className="route-section"><FeatureStrip /><RouteCards items={[
        { title: "Paper-based body", text: "The carton form gives the pilot a clear, flat surface for brand communication." },
        { title: "Resealable cap", text: "A familiar cap lets people carry the carton between sips." },
        { title: "Campaign-ready panels", text: "Printed faces create room for messages, offers and QR-led experiences." },
      ]} /></section>
    </PageFrame>
  );
}
