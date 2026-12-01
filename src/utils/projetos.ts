/**
 * Obras de destaque exibidas na Home e no Portfólio.
 * Preencha aqui os grandes projetos (estádios, edifícios, etc.).
 * Enquanto a lista estiver vazia, a seção simplesmente não aparece no site.
 *
 * Exemplo:
 * {
 *   titulo: "Nome da obra",
 *   tipo: "Estádio",              // Estádios | Edifícios Comerciais | Residenciais | Industriais ...
 *   contratante: "Nome da construtora/cliente",
 *   local: "São Paulo – SP",
 *   escopo: "Instalações elétricas de média e baixa tensão, cabine primária...",
 *   ano: "2014",                  // opcional
 *   area: "120.000 m²",           // opcional
 *   imagem: "/projetos/obra.jpg", // opcional (colocar em /public/projetos)
 * }
 */
export type Projeto = {
  titulo: string;
  tipo: string;
  contratante: string;
  local: string;
  escopo: string;
  ano?: string;
  area?: string;
  imagem?: string;
};

export const projetosDestaque: Projeto[] = [];
