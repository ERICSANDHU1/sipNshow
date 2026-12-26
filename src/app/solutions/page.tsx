import { industries } from "@/data/site";
import PageFrame from "@/components/PageFrame";
import { RouteCards } from "@/components/RouteContent";

export const metadata = {
  description: "Bring a branded water pilot to the places where people already gather.",
  title: "Solutions · SipNShow"
};

export default function SolutionsPage() {
  return <PageFrame title="Solutions by venue." action={["Distribution partners","/solutions/distribution-partners"]} intro="Bring a branded water pilot to the places where people already gather.">
    <section className="route-section"><RouteCards items={industries.map(item => ({
        title: item.name, text: item.point, href: "/solutions/" + item.slug,
      }))} /></section>
  </PageFrame>;
}
