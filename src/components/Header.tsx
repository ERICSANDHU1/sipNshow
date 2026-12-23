"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, BookOpen, Box, ChevronDown, CircleHelp, Droplet,
  Mail, MapPin, Menu, Palette, Sprout, Users, X,
} from "lucide-react";
import { navigation } from "@/data/site";
import styles from "./Header.module.css";

const linkIcons = {
  product: Droplet, experience: Box, journey: Sprout, design: Palette,
  distribution: Users, notes: BookOpen, faq: CircleHelp, contact: Mail,
};

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label={navigation.home}>
      <span aria-hidden="true" />
      {navigation.brand}
    </a>
  );
}

function QuoteLink() {
  return (
    <a className={`pill ${styles.quote}`} href="#quote">
      {navigation.quote}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function Header() {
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
          if ("target" in item) {
            return <a key={item.target} href={`#${item.target}`}>{item.label}</a>;
          }
          const expanded = open === item.id;
          return (
            <div
              className={styles.group}
              key={item.id}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
              }}
            >
              <button
                id={`trigger-${item.id}`}
                aria-expanded={expanded}
                aria-controls={`links-${item.id}`}
                onClick={() => setOpen(expanded ? null : item.id)}
              >
                {item.label}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div id={`links-${item.id}`} className={styles.links} hidden={!expanded}>
                {item.links.map(([label, target]) => {
                  const Icon = linkIcons[target as keyof typeof linkIcons] ?? MapPin;
                  return (
                    <a key={target} href={`#${target}`}>
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      {label}
                    </a>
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
