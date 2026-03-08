"use server";

import { PrismaClient, ProfileType, TechLevel } from "@prisma/client";

// Evita conexões múltiplas desnecessárias no Next.js (hot-reload)
// Sugestão de best practice: instanciar no lib/prisma.ts e importar aqui.
const prisma = new PrismaClient();

// Tipagem de retorno da Server Action
export type RecommendedToolResponse = {
  id: string;
  name: string;
  description: string;
  websiteUrl: string;
  pricingModel: string;
  tags: { name: string }[];
  category: { name: string };
  relevanceScore: number;
};

/**
 * Motor de Recomendação Base:
 * Busca no banco as ferramentas priorizando categorias associadas ao perfil.
 * 
 * @param profileType - Perfil do usuário (Ex: DEVELOPER, DESIGNER)
 * @param techLevel - Nivel Técnico (Ex: BEGINNER, ADVANCED)
 */
export async function getRecommendedTools(
  profileType: ProfileType,
  techLevel: TechLevel
): Promise<RecommendedToolResponse[]> {
  try {
    // 1. Mapeamento heurístico simples: Perfis -> Slugs de Categorias alvo
    // Em um cenário real, isso poderia vir de uma tabela de pesos, embeddings ou modelo de IA.
    const profileCategoryMap: Record<ProfileType, string[]> = {
      DEVELOPER: ["code", "architecture", "serverless", "databases", "devops"],
      DESIGNER: ["ui-ux", "generative-art", "video-editing", "assets"],
      MARKETER: ["copywriting", "social-media", "analytics", "seo"],
      MANAGER: ["productivity", "project-management", "diagramming"],
      OTHER: ["general", "productivity"]
    };

    const targetCategories = profileCategoryMap[profileType] || profileCategoryMap.OTHER;

    // 2. Busca todas as ferramentas (com relacionamentos)
    // Para MVP rápido buscando tudo para scoring em memória. 
    // Com mais dados, a subquery deve ser feita diretamente no Prisma ou PostgreSQL (ex: pgvector).
    const tools = await prisma.aITool.findMany({
      include: {
        category: true,
        tags: true,
      },
    });

    // 3. Sistema de Scoring Base (0 a 100)
    const scoredTools = tools.map((tool) => {
      let score = 0;

      // Match pela Categoria principal do Perfil (Peso 50)
      if (targetCategories.includes(tool.category.slug)) {
        score += 50;
      }

      // Match pelo Nivel Técnico (Heurística baseada nas Tags)
      // Exemplo: 'advanced', 'complex', 'enterprise' vs 'beginner-friendly', 'nocode'
      const toolTags = tool.tags.map(t => t.name.toLowerCase());
      const hasAdvancedTag = toolTags.includes('advanced') || toolTags.includes('complex');
      const hasBeginnerTag = toolTags.includes('nocode') || toolTags.includes('beginner-friendly');
      
      if (techLevel === 'BEGINNER') {
         if (hasBeginnerTag) score += 20;
         if (hasAdvancedTag) score -= 20;
      } else if (techLevel === 'ADVANCED') {
         if (hasAdvancedTag) score += 20;
         if (hasBeginnerTag) score -= 10;
      } else {
         // INTERMEDIATE
         score += 10;
      }

      // Base score para garantir ranqueamento (bonus heurístico)
      score += 10;

      return {
        id: tool.id,
        name: tool.name,
        description: tool.description,
        websiteUrl: tool.websiteUrl,
        pricingModel: tool.pricingModel,
        tags: tool.tags.map(t => ({ name: t.name })),
        category: { name: tool.category.name },
        relevanceScore: Math.min(Math.max(score, 0), 100), // Intervalo 0 a 100
      };
    });

    // 4. Ordenação e entrega das Top 10 Recomendações
    return scoredTools
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 10);

  } catch (error) {
    console.error("[getRecommendedTools] Erro ao gerar as recomendações:", error);
    throw new Error("Não foi possível gerar as ferramentas recomendadas no momento.");
  }
}
