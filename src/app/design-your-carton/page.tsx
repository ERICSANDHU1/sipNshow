import PageFrame from "@/components/PageFrame";
import { Designer } from "@/components/Campaign";

export const metadata = {
  description: "Preview a campaign message on the 500 ml prototype. Artwork stays on this device.",
  title: "Design your carton · SipNShow"
};

export default function DesignPage() {
  return (
    <PageFrame title="Your artwork in 3D." intro="Preview a campaign message on the 500 ml prototype. Artwork stays on this device.">
      <Designer />
    </PageFrame>
  );
}
