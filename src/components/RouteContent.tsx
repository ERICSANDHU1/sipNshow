import Link from "next/link";
import { ArrowUpRight, Droplet, Leaf, QrCode, Sprout } from "lucide-react";

export function RouteCards({
  items,
}: {
  items: Array<{ title: string; text: string; href?: string }>;
}) {
  return (
    <div className="route-cards">
      {items.map((item, index) => (
        <div key={item.title}>
          <small>0{index + 1}</small>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
          {item.href && (
            <Link className="route-link" href={item.href}>
              {item.href === "/design-your-carton" ? "Design your carton" : item.href === "/contact" ? "Contact us" : item.href === "/resources/field-notes" ? "Read the guide" : "Explore " + item.title} <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

export function FeatureStrip() {
  return (
    <div className="feature-strip">
      <div><Droplet /><strong>500 ml prototype</strong><span>Resealable cap</span></div>
      <div><QrCode /><strong>QR campaigns</strong><span>Offers from printed panels</span></div>
      <div><Sprout /><strong>Seed component</strong><span>Planned for planting</span></div>
      <div><Leaf /><strong>Delhi NCR</strong><span>First pilot region</span></div>
    </div>
  );
}
