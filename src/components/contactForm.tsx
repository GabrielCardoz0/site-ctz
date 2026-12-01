"use client";

import { FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/utils";

const field = "w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      "Olá! Gostaria de solicitar um orçamento.",
      `Nome: ${d.get("nome")}`,
      `E-mail: ${d.get("email")}`,
      `Telefone: ${d.get("telefone")}`,
      `Serviço: ${d.get("assunto")}`,
      `Mensagem: ${d.get("mensagem")}`,
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="nome" className="mb-1 block text-sm font-semibold">Nome *</label>
        <input id="nome" name="nome" required autoComplete="name" className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">E-mail *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="telefone" className="mb-1 block text-sm font-semibold">Telefone *</label>
          <input id="telefone" name="telefone" type="tel" required autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="assunto" className="mb-1 block text-sm font-semibold">Serviço de interesse</label>
        <select id="assunto" name="assunto" className={field}>
          <option>Instalações elétricas</option>
          <option>Cabine primária</option>
          <option>Retrofit de cabines</option>
          <option>Cabeamento estruturado</option>
          <option>Manutenção</option>
          <option>Outro</option>
        </select>
      </div>
      <div>
        <label htmlFor="mensagem" className="mb-1 block text-sm font-semibold">Mensagem *</label>
        <textarea id="mensagem" name="mensagem" required rows={5} className={field} />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto"><FaWhatsapp size={18} /> Enviar pelo WhatsApp</button>
    </form>
  );
}
