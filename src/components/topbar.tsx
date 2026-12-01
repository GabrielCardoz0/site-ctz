"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import logo from "../../public/logo-full-white.svg";
import { infos, sitePages } from "@/utils/infos";
import { classNames, whatsappLink } from "@/utils";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-50 bg-brand shadow-md">
      <div className="hidden bg-brand-dark text-xs text-white/80 md:block">
        <div className="container-x flex items-center justify-between py-2">
          <span>{infos.businessHours[0]} · Atendimento emergencial 24h</span>
          <a href={`mailto:${infos.email}`} className="hover:text-white">{infos.email}</a>
        </div>
      </div>

      <div className="container-x flex items-center justify-between py-3">
        <Link href="/" aria-label="CTZ - página inicial">
          <Image src={logo} alt="CTZ" width={130} priority />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sitePages.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={classNames(
                    "rounded px-4 py-2 text-sm font-semibold transition-colors hover:text-accent",
                    isActive(item.path) ? "text-accent" : "text-white"
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-accent hidden sm:inline-flex">
            <FaWhatsapp size={18} /> Solicitar orçamento
          </a>
          <button
            type="button"
            className="rounded p-2 text-white md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto bg-brand pb-6 shadow-lg md:hidden">
          <ul className="container-x flex flex-col py-4">
            {sitePages.map((item) => (
              <li key={item.path} className="border-b border-white/10">
                <Link
                  href={item.path}
                  className={classNames("block py-4 text-lg font-semibold", isActive(item.path) ? "text-accent" : "text-white")}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x flex flex-col gap-3 pt-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-accent">
              <FaWhatsapp size={18} /> Solicitar orçamento
            </a>
            <a href={`tel:+${infos.whatsapp}`} className="btn-outline">
              <FaPhoneAlt size={14} /> {infos.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
