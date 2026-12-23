"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { photos } from "@/data/site";

export default function Gallery() {
  const ids = [8, 7, 2, 3, 9, 5, 6, 4, 1];
  const [index, setIndex] = useState(0);
  const id = ids[index];
  return (
    <figure
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setIndex((index + 8) % 9);
        if (e.key === "ArrowRight") setIndex((index + 1) % 9);
      }}
    >
      <div className="filmstrip">
        {ids.map((n, i) => (
          <button
            key={n}
            aria-label={"Show " + photos[n - 1]}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <Image unoptimized src={"/photo" + n + ".jpeg"} fill alt="" />
          </button>
        ))}
      </div>
      <Image
        key={id}
        fill
        unoptimized
        src={"/photo" + id + ".jpeg"}
        alt={"SipNShow prototype: " + photos[id - 1]}
      />
      <figcaption>
        <button
          aria-label="Previous photo"
          onClick={() => setIndex((index + ids.length - 1) % ids.length)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / 9 · {photos[id - 1]}
        </span>
        <button
          aria-label="Next photo"
          onClick={() => setIndex((index + 1) % ids.length)}
        >
          <ArrowRight />
        </button>
      </figcaption>
    </figure>
  );
}
