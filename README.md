# CNA-Importer-Website

Landing page pública de apresentação da **Plataforma de Análise Estatística do Concurso Nacional de Acesso (CNA)**, desenvolvida no âmbito de estágio curricular da Licenciatura em Engenharia de Sistemas Informáticos junto dos Serviços de Tecnologias e Sistemas de Informação (STSI) do IPCA.

**Site:** https://cnai.grushq.workers.dev/

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```text
src/
├─ assets/styles/    Estilos globais e design tokens
├─ components/
│  ├─ layout/        Cabeçalho e rodapé institucional
│  ├─ sections/      Secções da landing page
│  └─ ui/            Componentes reutilizáveis e diagrama SVG
├─ composables/      Tabs, disclosure, scroll suave e estado de scroll
└─ data/             Conteúdo estruturado da apresentação
```

## Nota

Esta página é uma apresentação pública ao nível funcional, arquitetural e conceptual. Código-fonte, infraestrutura interna, repositórios e dados institucionais não são expostos.
