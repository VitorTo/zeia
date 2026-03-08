# Arquitetura do Projeto ZEIA (MVP)

A arquitetura do projeto foi estruturada visando a separação de responsabilidades, escalabilidade e manutenibilidade, seguindo as melhores práticas do Next.js 14+ (App Router).

## Estrutura de Pastas Sugerida

```text
c:/projects/zeia/
├── prisma/
│   └── schema.prisma         # Definições do banco de dados (Entidades, Relacionamentos)
├── src/
│   ├── app/                  # Rotas e páginas da aplicação (App Router)
│   │   ├── layout.tsx        # Layout root, provedores de estado (Session, Theme, React Query)
│   │   ├── page.tsx          # Landing page (Hero section)
│   │   ├── onboarding/       # Fluxo de questionário de perfil
│   │   │   └── page.tsx      
│   │   └── dashboard/        # Área logada onde as ferramentas recomendadas aparecem
│   │       └── page.tsx      
│   │
│   ├── actions/              # Server Actions do Next.js (Mutações em sua maioria e lógica leve)
│   │   ├── getRecommendedTools.ts  # Retorna ferramentas baseadas no perfil do usuário
│   │   └── userOnboarding.ts       # Salva os dados do onboarding do usuário
│   │
│   ├── services/             # Core da lógica de negócio e consultas complexas ao DB
│   │   ├── recommendationService.ts # Algoritmo detalhado de curadoria/scoring das IAs
│   │   └── aiCategorization.ts      # Integrações futuras com LLMs para categorização
│   │
│   ├── components/           # Componentes React
│   │   ├── ui/               # Componentes genéricos e primitivos (shadcn/ui via Radix)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── input.tsx
│   │   ├── landing/          # Componentes específicos da Landing Page
│   │   │   ├── Hero.tsx
│   │   │   └── Features.tsx
│   │   ├── recommendations/  # Componentes de listagem e cards de IA
│   │   │   └── AIToolCard.tsx
│   │   └── forms/            # Formulários (ex: onboarding)
│   │
│   ├── lib/                  # Utilitários globais e instâncias Singleton
│   │   ├── prisma.ts         # Instância global do Prisma Client (evita leaks no hot reload)
│   │   └── utils.ts          # Função utilitária cn() do Tailwind Merge (usada pelo shadcn/ui)
│   │
│   └── types/                # Definições de tipos TypeScript compartilhados
│       ├── prisma.ts         # Types gerados/extendidos (ex: tipos complexos com includes)
│       └── recommendation.ts # Interfaces customizadas para o motor de curadoria
```

## Separação de Responsabilidades

1. **`app/`**: Apenas arquivos de roteamento e views (Server Components por padrão). Componentes interativos recebem `"use client"`.
2. **`components/ui/`**: Mantém a UI isolada e padronizada através do Shadcn/ui.
3. **`actions/`**: Facilita a comunicação Client-Server sem necessidade de criar endpoints de API formais, utilizando funções do Server Components/Actions.
4. **`services/`**: Desacopla as lógicas pesadas, algoritmos complexos (como a curadoria das ferramentas) do Controller (Server Actions). Facilita testes unitários.
5. **`lib/`**: Ferramentas de suporte transversais.
