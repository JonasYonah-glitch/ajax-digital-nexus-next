// ============================================
// MERGE RESEARCH — Cola direto no Code node
// Substitui o "Merge Research" atual
// ============================================

const keywordData = $('Extract Top 3 URLs').item.json;
const allItems = $input.all();
const articles = [];

for (const item of allItems) {
  const data = item.json?.data;
  if (!data?.content) continue;

  let content = data.content || '';

  // Limpeza
  content = content
    .replace(/Veja também[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi, '')
    .replace(/Leia também[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi, '')
    .replace(/Mais lidas[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi, '')
    .replace(/Newsletter[\s\S]*?(?=\n\n[A-Z]|\n##|$)/gi, '')
    .replace(/Compartilhe[\s\S]*?(?=\n\n|$)/gi, '')
    .replace(/\[.*?(Facebook|Twitter|LinkedIn|WhatsApp).*?\]\(.*?\)/g, '')
    .replace(/\?utm_[^\s)]+/g, '')
    .replace(/Tags:.*$/gm, '')
    .replace(/Fonte:.*$/gm, '')
    .replace(/©.*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Subtitulos
  const headings = (content.match(/^#{2,3}\s+.+$/gm) || [])
    .map(h => h.replace(/^#+\s+/, '').trim());

  // Imagens
  const images = [];
  if (data.metadata?.['og:image']) images.push(data.metadata['og:image']);
  const imgRegex = /https?:\/\/[^\s"'<>)]+\.(jpg|jpeg|png|webp|gif)(?:\?[^\s"'<>)]*)?/gi;
  let m;
  while ((m = imgRegex.exec(content)) !== null) {
    if (!m[0].includes('tracking') && !m[0].includes('pixel') && !m[0].includes('logo') && !m[0].includes('avatar')) {
      images.push(m[0]);
    }
  }

  articles.push({
    pos: articles.length + 1,
    title: data.title || '',
    url: data.url || '',
    words: content.split(/\s+/).length,
    headings,
    hasLists: /^[-*]\s|^\d+\.\s/m.test(content),
    hasTables: /\|.*\|.*\|/m.test(content),
    images: [...new Set(images)].slice(0, 3),
    content: content.substring(0, 4000)
  });
}

// Topicos e imagens de todos os artigos
const allTopics = [...new Set(articles.flatMap(a => a.headings))];
const allImages = [...new Set(articles.flatMap(a => a.images))].slice(0, 5);
const paa = keywordData.serper_people_also_ask || [];

// Briefing organizado
const briefing = `KEYWORD: "${keywordData.keyword}"
TIPO: ${keywordData.tipo} | PILAR: ${keywordData.pilar} | CPC: ${keywordData.cpc}

PERGUNTAS DAS PESSOAS (PAA):
${paa.length > 0 ? paa.map((q, i) => `${i+1}. ${q}`).join('\n') : 'Nenhuma — crie perguntas relevantes'}

TOPICOS DOS CONCORRENTES:
${allTopics.length > 0 ? allTopics.map((t, i) => `${i+1}. ${t}`).join('\n') : 'Nenhum identificado'}

IMAGENS DISPONIVEIS:
${allImages.length > 0 ? allImages.join('\n') : 'Nenhuma — nao insira imagens'}

${articles.map(a => `--- CONCORRENTE #${a.pos}: "${a.title}" (${a.words} palavras) ---
${a.content}`).join('\n\n')}

MISSAO: Escreva artigo MELHOR que esses ${articles.length}. Cubra todos os topicos + adicione novos.`;

console.log(`Keyword: ${keywordData.keyword} | Artigos: ${articles.length} | Topicos: ${allTopics.length} | Imagens: ${allImages.length}`);

return [{
  json: {
    keyword: keywordData.keyword,
    tipo: keywordData.tipo,
    pilar: keywordData.pilar,
    cpc: keywordData.cpc,
    people_also_ask: paa,
    images_available: allImages,
    research_summary: briefing
  }
}];