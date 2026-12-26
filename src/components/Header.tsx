"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, BookOpen, Box, ChevronDown, CircleHelp, Droplet,
  Mail, MapPin, Menu, Palette, Sprout, Users, X,
} from "lucide-react";
import { navigation } from "@/data/site";
import styles from "./Header.module.css";

const linkIcons: Record<string, typeof MapPin> = {
  "/product": Droplet, "/prototype": Box, "/product/how-it-works": Sprout,
  "/design-your-carton": Palette, "/solutions/distribution-partners": Users,
  "/resources/field-notes": BookOpen, "/resources/faqs": CircleHelp, "/contact": Mail,
};

export function Logo() {
  return (
    <Link href="/" aria-current={usePathname() === "/" ? "page" : undefined} className="logo" aria-label={navigation.home}>
      <span aria-hidden="true" />
      {navigation.brand}
    </Link>
  );
}

function QuoteLink() {
  return (
    <Link className={`pill ${styles.quote}`} href="/get-a-quote" aria-current={usePathname() === "/get-a-quote" ? "page" : undefined}>
      {navigation.quote}
      <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setMobile(false);
    setOpen(null);
  }

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 1080px)");
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        close();
      }
    }
    compact.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      compact.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  return (
    <header
      className={styles.bar}
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) {
          document.getElementById(`trigger-${open}`)?.focus();
          setOpen(null);
        } else if (mobile) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <Logo />
      <div className={styles.compact}>
        <QuoteLink />
        <button
          ref={toggle}
          aria-label={mobile ? navigation.close : navigation.menu}
          aria-expanded={mobile}
          aria-controls="primary-nav"
          onClick={() => mobile ? close() : setMobile(true)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="primary-nav" aria-label={navigation.label} data-expanded={mobile}>
        {navigation.items.map((item) => {
          const current = path === item.href;
          const label = <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>{item.label}</Link>;
          if (!("links" in item)) return label;
          const id = item.href.slice(1);
          const expanded = open === id;
          return (
            <div
              className={styles.group}
              data-active={item.links.some(([, href]) => href === path)}
              key={id}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
              }}
            >
              {label}
              <button
                aria-label={item.label + " menu"}
                id={`trigger-${id}`}
                aria-expanded={expanded}
                aria-controls={`links-${id}`}
                onClick={() => setOpen(expanded ? null : id)}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div id={`links-${id}`} className={styles.links} hidden={!expanded}>
                {item.links.map(([label, target]) => {
                  const Icon = linkIcons[target] ?? MapPin;
                  return (
                    <Link key={target} href={target} aria-current={target === path ? "page" : undefined}>
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
      <QuoteLink />
    </header>
  );
}
