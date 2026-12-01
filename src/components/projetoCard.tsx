import Image from "next/image";
import { FaMapMarkerAlt, FaBuilding } from "react-icons/fa";
import type { Projeto } from "@/utils/projetos";

export default function ProjetoCard({ p }: { p: Projeto }) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative h-48 bg-brand">
        {p.imagem ? (
          <Image src={p.imagem} alt={p.titulo} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-white/30"><FaBuilding size={56} /></div>
        )}
        <span className="absolute left-3 top-3 rounded bg-accent px-3 py-1 text-xs font-bold text-brand-dark">{p.tipo}</span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-brand">{p.titulo}</h3>
        <p className="mt-1 flex items-center gap-2 text-sm text-gray-500"><FaMapMarkerAlt /> {p.local}</p>
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex gap-2"><dt className="font-semibold text-ink">Contratante:</dt><dd className="text-gray-600">{p.contratante}</dd></div>
          {p.area && <div className="flex gap-2"><dt className="font-semibold text-ink">Área:</dt><dd className="text-gray-600">{p.area}</dd></div>}
          {p.ano && <div className="flex gap-2"><dt className="font-semibold text-ink">Ano:</dt><dd className="text-gray-600">{p.ano}</dd></div>}
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">{p.escopo}</p>
      </div>
    </article>
  );
}
