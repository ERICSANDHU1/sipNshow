import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { actions, panels, process, type Campaign } from "@/data/industryCampaigns";
import { Pack, Pair } from "./Edition";
import Preview from "./Preview";
import styles from "./industry.module.css";

function Actions() {
  return <div className={styles.actions}>
    {actions.map(([label, href], index) =>
      <Link key={href} href={href} className="pill">
        {label}{index === 0 && <ArrowUpRight aria-hidden/>}
      </Link>
    )}
  </div>;
}

export default function Industry({ name, campaign }: { name: string; campaign: Campaign }) {
  const { icon: Icon, title, intro, steps, benefits, print, preview, stories, faq, closing } = campaign;
  return <main className={styles.industry}>
    <section className={styles.blue}>
      <div className={styles.lead}>
        <div>
          <small><Icon aria-hidden/>{name}</small>
          <h1>{title.map(line => <span key={line}>{line} </span>)}</h1>
          <p>{intro}</p>
          <Actions/>
        </div>
        <Pair print={print}/>
      </div>
    </section>
    <section>
      <div className={styles.process}>
        <h2>How it works.</h2>
        <ol>
          {process.map(([Step, label], index) =>
            <li key={label}>
              <div><Step aria-hidden/><span>0{index + 1}</span></div>
              <h3>{label}</h3>
              <p>{steps[index]}</p>
            </li>
          )}
        </ol>
      </div>
    </section>
    <section className={styles.blue}>
      <div className={styles.split}>
        <div><small>Benefits · {name}</small><h2>{campaign.benefitTitle}</h2></div>
        <ul className={styles.benefits}>
          {benefits.map(([Mark, label, body]) =>
            <li key={label}>
              <Mark aria-hidden/>
              <div><h3>{label}</h3><p>{body}</p></div>
            </li>
          )}
        </ul>
      </div>
    </section>
    <section>
      <div className={styles.preview}>
        <Preview key={print.motif} edition={print.edition} labels={panels} descriptions={preview}>
          <Pack print={print}/>
          <Pack print={print} side/>
        </Preview>
      </div>
    </section>
    <section className={styles.stories}>
      <div>
        <small>Campaign ideas</small>
        <h2>{campaign.storiesTitle}</h2>
        {stories.map(([photo, alt, label, body], index) =>
          <div key={photo} className={styles.story}>
            <div>
              <Image src={`/solutions/${photo}.jpg`} alt={alt} fill
                sizes="(max-width: 740px) 100vw, (max-width: 1480px) 50vw, 700px"/>
            </div>
            <div>
              <small>0{index+1} / 02</small>
              <h3>{label}</h3>
              <p>{body}</p>
            </div>
          </div>
        )}
      </div>
    </section>
    <section>
      <div className={styles.split}>
        <div><small>{name}</small><h2>Frequently asked questions.</h2></div>
        <div className={styles.faq}>
          {faq.map(([question, answer]) =>
            <details key={question} name="campaign-faq">
              <summary>{question}<Plus aria-hidden/></summary>
              <p>{answer}</p>
            </details>
          )}
        </div>
      </div>
    </section>
    <section className={styles.blue}>
      <div className={styles.closing}>
        <div><h2>{closing[0]}</h2><p>{closing[1]}</p><Actions/></div>
        <div aria-hidden="true"><Pack print={print}/></div>
      </div>
    </section>
  </main>;
}
