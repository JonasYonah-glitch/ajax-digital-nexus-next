export interface FAQItem {
  question: string;
  answer: string;
  keywords: string[];
  category: string;
}

// NOTA: FAQs de agendamento foram removidas pois a IA do chat agora faz agendamentos diretamente
export const faqData: FAQItem[] = [
  {
    question: 'O que é a Ajax Hub?',
    answer: 'A Ajax Hub é uma plataforma digital que oferece soluções inteligentes para agendamentos, atendimento ao cliente e muito mais. Nossa missão é facilitar a comunicação e o gerenciamento de agendamentos de forma eficiente.',
    keywords: ['ajax hub', 'o que é', 'sobre', 'empresa', 'plataforma'],
    category: 'geral'
  },
  {
    question: 'Como entro em contato com o suporte?',
    answer: 'Você pode entrar em contato conosco através do chat de atendimento disponível no site, ou através da página de contato. Nossa equipe está pronta para ajudá-lo com qualquer dúvida ou problema.',
    keywords: ['suporte', 'contato', 'ajuda', 'atendimento', 'falar com alguém', 'help'],
    category: 'suporte'
  },
  {
    question: 'Esqueci minha senha, o que fazer?',
    answer: 'Na página de login, clique em "Esqueci minha senha" e siga as instruções para redefinir sua senha. Você receberá um email com as instruções para criar uma nova senha.',
    keywords: ['senha', 'esqueci senha', 'recuperar senha', 'resetar senha', 'password'],
    category: 'conta'
  }
];

/**
 * Busca uma resposta FAQ baseada na pergunta do usuário
 * @param userQuestion - A pergunta do usuário
 * @returns A resposta FAQ correspondente ou null se não encontrar
 */
export function findFAQAnswer(userQuestion: string): FAQItem | null {
  const normalizedQuestion = userQuestion.toLowerCase().trim();
  
  // Remover pontuação e caracteres especiais
  const cleanQuestion = normalizedQuestion.replace(/[^\w\s]/g, ' ');
  
  // Dividir em palavras
  const words = cleanQuestion.split(/\s+/).filter(word => word.length > 2);
  
  // Buscar por correspondência de palavras-chave
  let bestMatch: FAQItem | null = null;
  let bestScore = 0;
  
  for (const faq of faqData) {
    let score = 0;
    
    // Verificar correspondência exata da pergunta
    if (normalizedQuestion.includes(faq.question.toLowerCase())) {
      score += 10;
    }
    
    // Verificar palavras-chave
    for (const keyword of faq.keywords) {
      const keywordLower = keyword.toLowerCase();
      if (normalizedQuestion.includes(keywordLower)) {
        score += 2;
      }
      // Verificar se alguma palavra da pergunta corresponde à palavra-chave
      for (const word of words) {
        if (keywordLower.includes(word) || word.includes(keywordLower)) {
          score += 1;
        }
      }
    }
    
    // Verificar palavras individuais
    for (const word of words) {
      if (faq.question.toLowerCase().includes(word)) {
        score += 0.5;
      }
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }
  
  // Retornar apenas se a pontuação for significativa (pelo menos 2 pontos)
  return bestScore >= 2 ? bestMatch : null;
}

/**
 * Busca FAQs por categoria
 * @param category - A categoria desejada
 * @returns Array de FAQs da categoria
 */
export function getFAQsByCategory(category: string): FAQItem[] {
  return faqData.filter(faq => faq.category === category);
}

/**
 * Busca FAQs por termo de busca
 * @param searchTerm - Termo para buscar
 * @returns Array de FAQs que correspondem ao termo
 */
export function searchFAQs(searchTerm: string): FAQItem[] {
  const normalizedTerm = searchTerm.toLowerCase().trim();
  const words = normalizedTerm.split(/\s+/).filter(word => word.length > 2);
  
  return faqData.filter(faq => {
    const questionLower = faq.question.toLowerCase();
    const answerLower = faq.answer.toLowerCase();
    
    // Verificar se o termo aparece na pergunta ou resposta
    if (questionLower.includes(normalizedTerm) || answerLower.includes(normalizedTerm)) {
      return true;
    }
    
    // Verificar palavras-chave
    for (const keyword of faq.keywords) {
      if (keyword.toLowerCase().includes(normalizedTerm)) {
        return true;
      }
    }
    
    // Verificar palavras individuais
    for (const word of words) {
      if (questionLower.includes(word) || answerLower.includes(word)) {
        return true;
      }
    }
    
    return false;
  });
}


