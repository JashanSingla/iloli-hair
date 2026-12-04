"use client";

import { useEffect, useState } from "react";
import { initSmoothScroll } from "@/lib/smoothScroll";
import Access from "./Access";
import Asides from "./Asides";
import Concept from "./Concept";
import Eyecatch from "./Eyecatch";
import Features from "./Features";
import FirstView from "./FirstView";
import Footer from "./Footer";
import Header from "./Header";
import IntroMask from "./IntroMask";
import Menu from "./Menu";
import Staff from "./Staff";

const preloadImages = [
  "/images/logo.svg",
  "/images/numlabel_1.svg",
  "/images/numlabel_2.svg",
  "/images/numlabel_3.svg",
  "/images/numlabel_4.svg",
  "/images/numlabel_5.svg",
  "/images/arrow.svg",
  "/images/feature_space.jpg",
  "/images/feature_treatment.jpg",
  "/images/feature_technic.jpg",
  "/images/feature_facility.jpg",
  "/images/eyecatch.jpg",
  "/images/staff_takagi.jpg",
  "/images/staff_makino.jpg",
  "/images/staff_sato.jpg",
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/concept_image.jpg",
  "/images/noise.jpg",
];

function loadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

export default function Site() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent;
    if (
      userAgent.indexOf("iPhone") > 0 ||
      userAgent.indexOf("iPod") > 0 ||
      userAgent.indexOf("iPad") > 0 ||
      userAgent.indexOf("Windows Phone") > 0 ||
      userAgent.indexOf("Android") > 0
    ) {
      document.body.classList.add("touch");
    }

    let cancelled = false;
    let timer: number | undefined;

    const images = Promise.all(preloadImages.map(loadImage));
    const fonts = document.fonts?.ready ?? Promise.resolve();

    Promise.all([images, fonts]).then(() => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
        if (cancelled) return;
        document.body.classList.add("open");
        setOpen(true);
      }, 500);
    });

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  return (
    <>
      <IntroMask open={open} />
      <Header />
      <FirstView open={open} />
      <Concept />
      <Features />
      <Eyecatch />
      <Menu />
      <Staff />
      <Access />
      <Asides />
      <Footer />
    </>
  );
}
