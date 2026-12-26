import { notFound } from "next/navigation";
import PageFrame from "@/components/PageFrame";
import { solutions } from "@/data/pages";
import Link from "next/link";
import { campaigns } from "@/data/industryCampaigns";
import Industry from "./Industry";

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getSolution({ params }: Props) {
  const { slug } = await params;
  return solutions.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getSolution(props);
  return { title: item.name + " · SipNShow", description: item.point };
}

export default async function SolutionPage(props: Props) {
  const item = await getSolution(props);
  const campaign = campaigns[item.slug];
  if (campaign) return <Industry name={item.name} campaign={campaign} />;
  return (
    <PageFrame title={item.name} intro={item.point} action={["All solutions", "/solutions"]}>
      <section className="split">
        <h2>Planning the pilot</h2>
        <div>
          <p>{item.plan}</p>
          <Link className="pill" href="/contact">Discuss a pilot ↗</Link>
        </div>
      </section>
    </PageFrame>
  );
}
