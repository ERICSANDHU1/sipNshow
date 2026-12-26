import LegalPage from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata = {
  title: legal.terms.title + " · SipNShow",
  description: legal.terms.description,
};

export default function Page() {
  return <LegalPage document={legal.terms}/>;
}
