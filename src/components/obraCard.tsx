import Image from "next/image";
import { FaBuilding, FaHome, FaHospital, FaIndustry, FaSchool, FaShoppingCart } from "react-icons/fa";
import { fotosObras } from "@/utils/fotos";

export type Obra = {
  name: string;
  local: string;
  client: string;
  construct_area?: string | null;
  execution_time?: string | null;
};

const iconePorSegmento: Record<string, typeof FaBuilding> = {
  comerciais: FaBuilding,
  industriais: FaIndustry,
  escolas: FaSchool,
  hospitais: FaHospital,
  residenciais: FaHome,
  shoppings: FaShoppingCart,
};

export default function ObraCard({ obra, segmento, segmentoNome, detalhes = false, priority = false }: {
  obra: Obra; segmento: string; segmentoNome?: string; detalhes?: boolean; priority?: boolean;
}) {
  const foto = fotosObras[obra.name];
  const Icone = iconePorSegmento[segmento] ?? FaBuilding;

  return (
    <article>
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-slate-100">
        {foto ? (
          <>
            <Image src={foto.src} alt={obra.name} fill priority={priority} sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw" className="object-cover" />
            {foto.credito && <span className="absolute bottom-0 right-0 bg-black/50 px-1.5 py-0.5 text-[10px] text-white/90">{foto.credito}</span>}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300"><Icone size={44} aria-hidden /></div>
        )}
        {segmentoNome && <span className="absolute left-0 top-0 bg-white px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700">{segmentoNome}</span>}
      </div>
      <h3 className="mt-3 font-bold leading-snug text-slate-900">{obra.name}</h3>
      <p className="text-sm text-slate-500">{obra.client} · {obra.local}</p>
      {detalhes && (obra.construct_area || obra.execution_time) && (
        <p className="mt-1 text-sm text-slate-600">
          {[obra.construct_area, obra.execution_time && `Prazo: ${obra.execution_time}`].filter(Boolean).join(" · ")}
        </p>
      )}
    </article>
  );
}
