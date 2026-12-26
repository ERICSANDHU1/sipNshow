import LegalPage from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata = {
  title: legal.privacy.title + " · SipNShow",
  description: legal.privacy.description,
};

export default function Page() {
  return <LegalPage document={legal.privacy}/>;
}
