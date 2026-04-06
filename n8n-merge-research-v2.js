// ============================================
// MERGE RESEARCH v2 — Junta TODOS os resultados
// Organiza contexto completo pro AI Agent
// ============================================
//
// COMO CONECTAR NO N8N:
// Input 1: Jina Top 1
// Input 2: Jina Top 2
// Input 3: Jina Top 3
// Todos conectam neste Code node
//
// OU: Usar um Merge node (mode: append) antes deste Code
// pra juntar os 3 outputs em 1 array
// ============================================

const keywordData = $('Extract Top 3 URLs').item.json;

// Pega TODOS os items que chegaram (dos 3 Jina)
const allItems = $input.all();

// ---- EXTRAIR E LIMPAR CONTEUDO DE CADA ARTIGO ----
const articles = [];

for (const item of allItems) {
  const data = item.json?.data;
  if (!data?.content) continue;

  let content = data.content || '';

  // ---- LIMPEZA DO CONTEUDO ----

  // Remove menus, headers, footers
  const cleanPatterns = [
    /^.*?(Skip to|Menu|Navigation|Header).*$/gmi,
    /Veja também[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi,
    /Mais lidas[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi,
    /Leia também[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi,
    /Artigos relacionados[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi,
    /Newsletter[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi,
    /Compartilhe[\s\S]*?(?=\n\n|$)/gi,
    /\[Compartilhar\].*$/gm,
    /\[.*?(Facebook|Twitter|LinkedIn|WhatsApp).*?\]\(.*?\)/g,
    /Tags:.*$/gm,
    /Publicado em:.*$/gm,
    /Por\s+[A-Z][a-z]+\s+[A-Z][a-z]+.*$/gm, // Remove autor
    /Fonte:.*$/gm,
    /Créditos?:.*$/gm,
    /©.*$/gm,
    /Todos os direitos.*$/gm,
    /Cookie|Privacy|Terms.*$/gmi,
  ];

  for (const pattern of cleanPatterns) {
    content = content.replace(pattern, '');
  }

  // Remove links de tracking
  content = content.replace(/\?utm_[^\s)]+/g, '');

  // Remove multiplas quebras de linha
  content = content.replace(/\n{3,}/g, '\n\n');
  content = content.trim();

  // ---- EXTRAIR ESTRUTURA DO ARTIGO ----

  // Pega subtitulos (## ou ###)
  const headings = (content.match(/^#{2,3}\s+.+$/gm) || [])
    .map(h => h.replace(/^#+\s+/, '').trim());

  // Pega listas
  const hasLists = /^[-*]\s|^\d+\.\s/m.test(content);

  // Pega tabelas
  const hasTables = /\|.*\|.*\|/m.test(content);

  // Conta palavras
  const wordCount = content.split(/\s+/).length;

  // ---- EXTRAIR IMAGENS ----
  const images = [];
  const imgRegex = /https?:\/\/[^\s"'<>)]+\.(jpg|jpeg|png|webp|gif)(?:\?[^\s"'<>)]*)?/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(content)) !== null) {
    if (!imgMatch[0].includes('tracking') &&
        !imgMatch[0].includes('pixel') &&
        !imgMatch[0].includes('doubleclick') &&
        !imgMatch[0].includes('facebook') &&
        !imgMatch[0].includes('google-analytics') &&
        !imgMatch[0].includes('avatar') &&
        !imgMatch[0].includes('logo') &&
        imgMatch[0].length < 500) {
      images.push(imgMatch[0]);
    }
  }

  // OG image como fallback
  if (data.metadata?.['og:image']) {
    images.unshift(data.metadata['og:image']);
  }

  articles.push({
    position: articles.length + 1,
    title: data.title || `Artigo ${articles.length + 1}`,
    url: data.url || '',
    wordCount,
    headings,
    hasLists,
    hasTables,
    images: [...new Set(images)].slice(0, 3), // Max 3 imagens unicas
    // Conteudo completo mas limitado a 4000 chars (pro contexto nao estourar)
    content: content.substring(0, 4000),
  });
}

// ---- MONTAR BRIEFING ORGANIZADO PRA IA ----

// Analise dos concorrentes
const competitorAnalysis = articles.map(a => {
  return `## ARTIGO #${a.position}: "${a.title}"
URL: ${a.url}
Palavras: ${a.wordCount}
Subtitulos: ${a.headings.join(' | ') || 'Nenhum'}
Tem listas: ${a.hasLists ? 'Sim' : 'Nao'}
Tem tabelas: ${a.hasTables ? 'Sim' : 'Nao'}
Imagens encontradas: ${a.images.length}

CONTEUDO:
${a.content}
`;
}).join('\n---\n\n');

// Topicos cobertos (union de todos os headings)
const allTopics = articles.flatMap(a => a.headings);
const uniqueTopics = [...new Set(allTopics)];

// Todas as imagens disponiveis
const allImages = articles.flatMap(a => a.images);
const uniqueImages = [...new Set(allImages)].slice(0, 5);

// People Also Ask
const paa = keywordData.serper_people_also_ask || [];

// ---- OUTPUT ORGANIZADO ----

const briefing = `
====================================
BRIEFING DE PESQUISA — KEYWORD: "${keywordData.keyword}"
====================================

TIPO DE ARTIGO: ${keywordData.tipo}
PILAR: ${keywordData.pilar}
CPC ESTIMADO: ${keywordData.cpc}

------------------------------------
PERGUNTAS QUE AS PESSOAS FAZEM (Google PAA):
------------------------------------
${paa.length > 0 ? paa.map((q, i) => `${i+1}. ${q}`).join('\n') : 'Nenhuma encontrada — crie suas proprias perguntas relevantes baseadas no tema'}

------------------------------------
TOPICOS QUE OS CONCORRENTES COBREM:
------------------------------------
${uniqueTopics.length > 0 ? uniqueTopics.map((t, i) => `${i+1}. ${t}`).join('\n') : 'Nenhum subtitulo identificado'}

------------------------------------
IMAGENS DISPONIVEIS PARA USAR:
------------------------------------
${uniqueImages.length > 0 ? uniqueImages.map((img, i) => `${i+1}. ${img}`).join('\n') : 'Nenhuma imagem encontrada — use descricoes genericas no alt'}

------------------------------------
ANALISE DOS ${articles.length} ARTIGOS QUE RANQUEIAM HOJE:
------------------------------------

${competitorAnalysis}

====================================
SUA MISSAO: Escrever um artigo MELHOR que esses ${articles.length}.
- Cubra TODOS os topicos que eles cobrem
- Adicione topicos que eles NAO cobriram
- Responda as perguntas do PAA
- Use as imagens disponiveis no corpo
- Inclua tabelas e listas (os concorrentes ${articles.some(a => a.hasTables) ? 'usam' : 'NAO usam'} tabelas — isso e uma oportunidade)
====================================
`;

console.log(`=== MERGE RESEARCH v2 ===`);
console.log(`Keyword: ${keywordData.keyword}`);
console.log(`Artigos processados: ${articles.length}`);
console.log(`Topicos encontrados: ${uniqueTopics.length}`);
console.log(`Imagens encontradas: ${uniqueImages.length}`);
console.log(`PAA: ${paa.length}`);
console.log(`Briefing total: ${briefing.length} chars`);

return [{
  json: {
    keyword: keywordData.keyword,
    tipo: keywordData.tipo,
    pilar: keywordData.pilar,
    cpc: keywordData.cpc,
    people_also_ask: paa,
    competitor_count: articles.length,
    topics_covered: uniqueTopics,
    images_available: uniqueImages,
    briefing: briefing
  }
}];
