# Integração do assistente (portfolio-ai-assistant)

## O que foi adicionado (feat/assistant-integration)

1. **`src/app/layout.tsx`** — `<script defer data-assistant-url src=.../widget.js>`: 1 integração,
   zero código do assistant no site (widget via shadow DOM). Renderiza só se
   `NEXT_PUBLIC_ASSISTANT_URL` estiver definida (sem env → sem script).
2. **`netlify.toml`** — CSP **Report-Only** c/ allowlist de `https://assistant.tamires.dev`
   (script-src + connect-src). Audite o painel Netlify/Browser antes de promover p/ enforcing.
3. **`cv.md`** — fonte textual do CV (sem contatos) que o CI do assistant indexa; citações
   apontam pro PDF público `/Tamires_Manhaes_CV_2026_pt.pdf` (definido via `CV_URL` no CI).
4. **`.github/workflows/notify-assistant.yml`** — push em `master` → `repository_dispatch` no
   repo `portfolio-ai-assistant` → indexer reindexa contra este repo.

## Passo a passo p/ ativar

1. **Netlify (site assistant)**: crie o site com base directory = `apps/api`
   (repo: portfolio-ai-assistant) → domínio ex. `assistant.tamires.dev`
2. **Env na Netlify do SITE**: `NEXT_PUBLIC_ASSISTANT_URL=https://assistant.tamires.dev`
3. **PAT**: fine-grained, repo `portfolio-ai-assistant`, permission **Contents: Read and
   write** → secret `GH_ASSISTANT_DISPATCH_PAT` (site Netlify Actions)
4. **Merge deste PR** → dispatch dispara → `index.yml` do assistant reindexa c/ este checkout
5. Teste manual: dark/light (toggle do site), mobile e desktop, perguntas e citações
