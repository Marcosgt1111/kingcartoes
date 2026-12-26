"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { navLinks, products, WHATSAPP_URL } from "@/lib/data";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeAll = () => {
      setOpen(false);
      setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) closeAll();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", closeAll);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      desktop.removeEventListener("change", closeAll);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const productGrid = (close: () => void) =>
    products.map((product) => (
      <Link
        key={product.slug}
        href={`#${product.slug}`}
        onClick={close}
        className="flex items-center gap-3 rounded-lg p-2 transition-colors duration-200 hover:bg-white/[0.06]"
      >
        <span
          className="relative h-14 w-16 shrink-0 overflow-hidden rounded-md"
          style={{ background: product.backdrop }}
        >
          <Image src={product.image} alt="" fill sizes="64px" className="object-contain p-1.5" />
        </span>
        <span className="min-w-0">
          <span className="block text-[15px] font-semibold text-white">{product.name}</span>
          <span className="block text-[13px] text-[#a8a49a]">{product.desc}</span>
        </span>
      </Link>
    ));

  return (
    <header
      ref={header}
      onMouseLeave={() => setMenu(false)}
      className="fixed inset-x-0 top-0 z-50 bg-ink/85 backdrop-blur-md"
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav className="hidden items-center lg:flex" aria-label="Principal">
          {navLinks.map((link) =>
            link.href === "#produtos" ? (
              <button
                key={link.href}
                type="button"
                aria-expanded={menu}
                aria-controls="menu-produtos"
                onMouseEnter={() => setMenu(true)}
                onClick={() => setMenu(true)}
                className={`flex min-h-[44px] items-center gap-1.5 px-4 text-[15px] transition-colors duration-200 ${
                  menu ? "text-white" : "text-[#b8b4aa] hover:text-white"
                }`}
              >
                {link.label}
                <svg
                  viewBox="0 0 10 6"
                  aria-hidden
                  className={`w-2.5 transition-transform duration-200 ${menu ? "rotate-180" : ""}`}
                >
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setMenu(false)}
                className="flex min-h-[44px] items-center px-4 text-[15px] text-[#b8b4aa] transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold !min-h-[44px] !px-4 !text-[15px]"
          >
            Orçamento
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative h-11 w-11 text-white lg:hidden"
          >
            <span
              className={`absolute left-3 block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-[21px] rotate-45" : "top-[18px]"
              }`}
            />
            <span
              className={`absolute left-3 block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-[21px] -rotate-45" : "top-[25px]"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="menu-produtos"
        className={`absolute left-1/2 top-[76px] hidden w-[760px] -translate-x-1/2 rounded-xl border border-white/10 bg-[#121110] p-4 shadow-card transition-[opacity,visibility] duration-200 lg:block ${
          menu ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-1">{productGrid(() => setMenu(false))}</div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="container-page h-[calc(100dvh-72px)] overflow-y-auto bg-ink pb-8 lg:hidden"
        >
          <div className="grid gap-1 rounded-xl bg-[#161514] p-2 sm:grid-cols-2">
            {productGrid(() => setOpen(false))}
          </div>
          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[56px] items-center border-b border-white/10 px-2 text-[17px] text-white last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
