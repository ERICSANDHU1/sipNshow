import Link from "next/link";

export default function PageFrame({
  children, title, intro, action,
}: {
  children: React.ReactNode;
  title: string;
  intro: string;
  action?: readonly [string, string];
}) {
  return (
    <main className="route-page">
      <section className="route-hero">
        <small>SipNShow · Delhi NCR pilot</small>
        <h1>{title}</h1>
        <p>{intro}</p>
        {action && <Link className="pill" href={action[1]}>{action[0]} ↗</Link>}
      </section>
      {children}
    </main>
  );
}
