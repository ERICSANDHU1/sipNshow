import PageFrame from "@/components/PageFrame";
import { FeatureStrip, RouteCards } from "@/components/RouteContent";

export const metadata = {
  description: "Sponsor a panel on a water carton for a college fest, office, event or everyday venue pilot.",
  title: "Advertise with SipNShow"
};

export default function AdvertisePage() {
  return <PageFrame title="Put your brand on water." action={["See the prototype","/prototype"]} intro="Sponsor a panel on a water carton for a college fest, office, event or everyday venue pilot.">
    <section className="route-section"><FeatureStrip /><RouteCards items={[
      { title: "Custom branding", text: "Preview your message, colours and logo on the carton before discussing production.", href: "/design-your-carton" },
      { title: "QR-led offers", text: "Connect a printed panel to an offer or digital experience your audience can act on.", href: "/resources/field-notes" },
      { title: "Pilot planning", text: "Share your audience, location and timing so we can shape the right pilot conversation.", href: "/contact" },
    ]} /></section>
  </PageFrame>;
}
