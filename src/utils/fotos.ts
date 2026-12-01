/**
 * Fotos das obras do portfólio.
 *
 * 1. Coloque a imagem em /public/obras (ex.: public/obras/shopping-bourbon.jpg).
 *    Prefira JPG com ~1600px de largura; o Next otimiza o resto.
 * 2. Cadastre aqui usando o NOME EXATO da obra (campo "name" em infos.tsx).
 * 3. Se a foto exigir atribuição (ex.: Wikimedia Commons, licença CC BY-SA), preencha "credito".
 *
 * Obras sem foto aparecem com um ícone neutro do segmento.
 */
export type Foto = { src: string; credito?: string };

export const fotosObras: Record<string, Foto> = {
  // "Shopping Bourbon - Pompéia": { src: "/obras/shopping-bourbon.jpg", credito: "Foto: Autor / CC BY-SA 4.0" },
};
