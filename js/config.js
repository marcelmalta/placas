/**
 * Configuração centralizada do site — TGF Arte e Gravações.
 *
 * Assim que o Thiago responder ao levantamento.md, basta atualizar
 * o número do WhatsApp, faixas de preço (se quiser exibir valores base)
 * e adicionar novas fotos/vídeos na lista SHOWCASE_ITEMS abaixo.
 */
export const SITE_CONFIG = {
  brandName: 'TGF Arte e Gravações',
  tagline: 'Transformando histórias em arte',
  instagramHandle: '@thiagofonsecabr',
  instagramUrl: 'https://www.instagram.com/thiagofonsecabr/',

  /**
   * Preencher somente com dígitos no formato DDI + DDD + Número.
   * Exemplo: '5511999998888'.
   * Enquanto estiver vazio (''), o botão do WhatsApp abre o texto pronto
   * para você escolher o contato diretamente no WhatsApp.
   */
  whatsappNumber: '',

  /**
   * Cidade/UF e prazo padrão exibidos após retorno do levantamento.md.
   */
  originCity: 'Envio para todo o Brasil',
  leadTimeNote: 'Prazo informado sob consulta na aprovação da arte',
};

/**
 * Textos informativos de valor exibidos no resumo de orçamento.
 * Caso o Thiago decida trabalhar com "a partir de R$ X", basta alterar aqui.
 */
export const PRICING_NOTES = {
  brasao: 'Brasão / Escudo 3D — orçamento personalizado conforme medida e complexidade do relevo.',
  memorias: 'Memória com Foto 3D — orçamento personalizado conforme recorte, elementos reais e tamanho.',
  lote: 'Pedido em Lote — condição especial progressiva por quantidade para turmas, batalhões e empresas.',
};

/**
 * Itens da galeria em movimento e do lightbox.
 * Para incluir novas peças, adicione um objeto seguindo este formato.
 */
export const SHOWCASE_ITEMS = [
  {
    id: 'video-brasao-sar',
    category: 'brasoes',
    type: 'video',
    src: './assets/videos/brasao-sar-3d.mp4',
    poster: './assets/images/poster-brasao-sar.jpg',
    title: 'Brasão SAR em alto relevo 3D',
    subtitle: 'Pintura metálica envelhecida, resina brilhante, capa laranja e tag em madeira.',
  },
  {
    id: 'video-memorias-patagonia',
    category: 'memorias',
    type: 'video',
    src: './assets/videos/memorias-3d.mp4',
    poster: './assets/images/poster-memorias-3d.jpg',
    title: 'Placa Memórias de Expedição 3D',
    subtitle: 'Madeira com borda queimada, foto recortada em camadas, pedras reais e resina.',
  },
  {
    id: 'foto-relevo-sar',
    category: 'brasoes',
    type: 'image',
    src: './assets/images/detalhe-relevo-sar.jpg',
    poster: './assets/images/detalhe-relevo-sar.jpg',
    title: 'Profundidade do relevo e brilho da resina',
    subtitle: 'Vista lateral mostrando as camadas esculpidas e o acabamento vitrificado.',
  },
  {
    id: 'foto-capa-sar',
    category: 'detalhes',
    type: 'image',
    src: './assets/images/detalhe-capa-sar.jpg',
    poster: './assets/images/detalhe-capa-sar.jpg',
    title: 'Capa protetora em tecido personalizada',
    subtitle: 'Acompanha a peça com estampa do emblema e lema da equipe.',
  },
  {
    id: 'foto-tag-sar',
    category: 'detalhes',
    type: 'image',
    src: './assets/images/detalhe-tag-sar.jpg',
    poster: './assets/images/detalhe-tag-sar.jpg',
    title: 'Tag / chaveiro em madeira gravada',
    subtitle: 'Detalhe complementar gravado em madeira com o mesmo brasão da placa.',
  },
  {
    id: 'foto-pedras-3d',
    category: 'memorias',
    type: 'image',
    src: './assets/images/detalhe-pedras-3d.jpg',
    poster: './assets/images/detalhe-pedras-3d.jpg',
    title: 'Aplicação de pedras naturais e borda rústica',
    subtitle: 'Texturas reais integradas à cena e seladas sob camada transparente de resina.',
  },
];
