import Guide from "@/components/Guide";
import { guides } from "@/data/pages";

const id = "resources/field-notes";
export const metadata = { title: guides[id].title + " · SipNShow", description: guides[id].intro };

export default function Page() {
  return <Guide id={id} />;
}
