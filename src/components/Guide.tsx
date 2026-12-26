import PageFrame from "./PageFrame";
import { RouteCards } from "./RouteContent";
import { guides } from "@/data/pages";

export default function Guide({ id }: { id: keyof typeof guides }) {
  const { title, intro, steps } = guides[id];
  return (
    <PageFrame title={title} intro={intro} action={["See the prototype", "/prototype"]}>
      <section className="route-section">
        <RouteCards items={steps.map(([title, text]) => ({ title, text }))} />
      </section>
    </PageFrame>
  );
}
