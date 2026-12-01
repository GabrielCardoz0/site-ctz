"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "../../public/logo-full-color.svg";
import { infos, sitePages } from "@/utils/infos";
import { classNames, whatsappLink } from "@/utils";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="CTZ - página inicial" className="shrink-0">
          <Image src={logo} alt="CTZ" width={112} priority />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-7 text-sm font-medium">
            {sitePages.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={classNames("py-5 hover:text-brand", isActive(item.path) ? "border-b-2 border-brand text-brand" : "text-slate-600")}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={`tel:+${infos.whatsapp}`} className="text-sm font-semibold text-slate-800 hover:text-brand">{infos.phone}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary py-2.5">Solicitar orçamento</a>
        </div>

        <button
          type="button"
          className="text-sm font-semibold text-slate-800 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="border-t border-slate-200 bg-white md:hidden">
          <ul className="container-x py-2">
            {sitePages.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className={classNames("block py-3 font-medium", isActive(item.path) ? "text-brand" : "text-slate-700")}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x grid gap-2 pb-5">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">Solicitar orçamento</a>
            <a href={`tel:+${infos.whatsapp}`} className="btn-secondary">Ligar {infos.phone}</a>
          </div>
        </div>
      )}
    </header>
  );
}
