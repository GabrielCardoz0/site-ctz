"use client";

import { FormEvent } from "react";
import { whatsappLink } from "@/utils";

const field = "w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const label = "mb-1 block text-sm font-medium text-slate-800";

export default function ContactForm({ servicos }: { servicos: string[] }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      "Olá! Gostaria de solicitar um orçamento.",
      `Nome: ${d.get("nome")}`,
      d.get("empresa") ? `Empresa: ${d.get("empresa")}` : "",
      `Telefone: ${d.get("telefone")}`,
      `E-mail: ${d.get("email")}`,
      `Serviço: ${d.get("assunto")}`,
      `Mensagem: ${d.get("mensagem")}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div><label htmlFor="nome" className={label}>Nome</label><input id="nome" name="nome" required autoComplete="name" className={field} /></div>
      <div><label htmlFor="empresa" className={label}>Empresa <span className="font-normal text-slate-500">(opcional)</span></label><input id="empresa" name="empresa" autoComplete="organization" className={field} /></div>
      <div><label htmlFor="telefone" className={label}>Telefone</label><input id="telefone" name="telefone" type="tel" required autoComplete="tel" className={field} /></div>
      <div><label htmlFor="email" className={label}>E-mail</label><input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
      <div className="sm:col-span-2">
        <label htmlFor="assunto" className={label}>Serviço</label>
        <select id="assunto" name="assunto" className={field}>
          {servicos.map((s) => <option key={s}>{s}</option>)}
          <option>Manutenção</option>
          <option>Outro</option>
        </select>
      </div>
      <div className="sm:col-span-2"><label htmlFor="mensagem" className={label}>Mensagem</label><textarea id="mensagem" name="mensagem" required rows={5} placeholder="Local da obra, tipo de instalação, prazo…" className={field} /></div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary">Enviar pelo WhatsApp</button>
        <p className="mt-2 text-xs text-slate-500">A mensagem é aberta no WhatsApp para você revisar antes de enviar.</p>
      </div>
    </form>
  );
}
