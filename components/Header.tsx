"use client";

import { useEffect, useRef, useState } from "react";
import { navItems, reserveUrl } from "@/lib/content";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!header || !container || !inner) return;

    const firstviewMain =
      document.querySelector<HTMLElement>(".firstview__main");

    const updateScrolled = () => {
      const headerHeight = container.offsetHeight;
      const top = firstviewMain?.getBoundingClientRect().top ?? 0;
      if (top < headerHeight) {
        if (scrolledRef.current) {
          scrolledRef.current = false;
          setScrolled(true);
        }
      } else if (!scrolledRef.current) {
        scrolledRef.current = true;
        setScrolled(false);
      }
    };

    const updateHeight = () => {
      const height = window.innerHeight;
      container.style.height = `${height}px`;
      inner.style.height = `${height}px`;
    };

    const onScroll = () => {
      updateScrolled();
      updateHeight();
    };

    window.addEventListener("scroll", onScroll, false);
    updateScrolled();
    updateHeight();

    return () => {
      window.removeEventListener("scroll", onScroll, false);
    };
  }, []);

  const closeMenu = () => {
    if (menuOpen) setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`header${scrolled ? " scrolled" : ""}${
        menuOpen ? " open" : ""
      }`}
    >
      <h1 className="header__logo">
        <div className="header__logo__img">ILOLI HAIR</div>
      </h1>
      <div ref={containerRef} className="header__container">
        <span
          className="header__toggle"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
        </span>
        <div className="header__reserve">
          <a
            href={reserveUrl}
            target="_blank"
            rel="noreferrer"
            className="header__reserve__link"
          >
            <span className="header__reserve__en">Reserve</span>
            <span className="header__reserve__ja">ご予約はこちら</span>
          </a>
        </div>
        <div ref={innerRef} className="header__container__inner">
          <div className="header__sublogo">
            <a href="#" className="header__sublogo__link" aria-label="ILOLI HAIR" />
          </div>
          <div className="header__container__main">
            <nav className="header__nav">
              <ul className="header__nav__list">
                {navItems.map((item) => (
                  <li key={item.href} className="header__nav__item">
                    <a
                      href={item.href}
                      className="header__nav__link"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="header__info">
              <dl className="header__info__column">
                <div className="opentime">
                  <dt>Open:</dt>
                  <dd>
                    <span>9:00 - 19:00</span>
                    最終受付：カット 19:00 / パーマ 18:00
                  </dd>
                </div>
                <div className="closetime">
                  <dt>Close:</dt>
                  <dd>月曜 / 第一,第三火曜</dd>
                </div>
              </dl>
              <dl className="header__info__column">
                <div className="tel">
                  <dt>Tel:</dt>
                  <dd>058-260-8220</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
