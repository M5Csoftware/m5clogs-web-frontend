"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

export interface TocHeading {
  id: string;
  text: string;
}

export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (headings.length < 4) return;
    const onScroll = () => {
      let current = 0;
      headings.forEach((h, i) => {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 160) {
          current = i;
        }
      });
      setActiveIndex(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  if (headings.length < 4) {
    return <div />;
  }

  return (
    <nav className="toc" aria-label="On this page">
      <b>On this page</b>
      <ol>
        {headings.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={i === activeIndex ? "on" : undefined}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(h.id);
                if (!el) return;
                const reduced = window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches;
                el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copiedText, setCopiedText] = useState("");
  const enc = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedText("Link copied");
    } catch {
      setCopiedText(url);
    }
  };

  return (
    <aside className="share" aria-label="Share">
      <b>Share</b>
      <div className="row">
        <a
          href={`https://wa.me/?text=${t}%20${enc}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
        >
          <Icon name="wa" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
        >
          <Icon name="li" />
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
        >
          <Icon name="fb" />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${enc}&text=${t}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
        >
          <Icon name="x" />
        </a>
        <button
          type="button"
          id="copyLink"
          aria-label="Copy link"
          onClick={handleCopy}
        >
          <Icon name="copy" />
        </button>
      </div>
      <p className="copied" id="copied" aria-live="polite">
        {copiedText}
      </p>
    </aside>
  );
}
