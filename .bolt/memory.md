# Project memory

## Product intent & audience

- Site institucional de página única para o "Grupo Emerald" (holding), Nuxt 3/4 + pnpm, com experiência 3D no Hero (Three.js).
- Seções oficiais: Hero, O Grupo, Empresas (Emerald Health e Emerald Systems com mesmo nível de destaque), Atuação, Visão e Contato; cabeçalho com navegação por âncoras (menu mobile) e rodapé com ano dinâmico.
- Conteúdo deve ser 100% fiel ao documento institucional — nada inventado.
- Público: corporativo/institucional; governado por AGENTS.md e documentação do projeto.

## Brand personality & voice

- Identidade: sofisticada, tecnológica e discreta; tom institucional.
- Microinterações discretas; animações de entrada por rolagem que respeitam `prefers-reduced-motion` e mantêm conteúdo visível sem JavaScript.

## Visual design & UX direction

- Fundo escuro esverdeado, paleta esmeralda; tipografia Space Grotesk + Inter (carregadas via Google Fonts, por não haver arquivos locais licenciados).
- Superfícies de vidro (glassmorphism).
- Hero com cristal facetado esmeralda 3D + partículas, em componente isolado: resposta suave ao cursor, pausa quando a aba fica inativa, versão simplificada para movimento reduzido e fallback estático sem WebGL.
- Favicon SVG provisório com o cristal esmeralda.
- Diretiva `v-reveal` deve aplicar classes iniciais via `getSSRProps` para evitar aviso de hidratação (classes de reveal aplicadas só no cliente geravam mismatch).

## Decisions, constraints & rationale

- Corrigido arquivo de workspace que quebrava o pnpm; Three.js adicionado às dependências.
- Lint, typecheck e build de produção passando.
- Qualidade exigida pelo AGENTS.md e documentação interna do projeto (não reproduzidos aqui).
- Sem credenciais/armazenamento seguro em uso até o momento.

## Open questions & assumptions

- E-mail de contato é provisório (aguardando endereço institucional oficial); faltam também WhatsApp, LinkedIn e Instagram, quando existirem.
- Favicon e identidade 3D são provisórios até aprovação do logotipo oficial (conforme documento de identidade).
- Responsividade não pôde ser testada visualmente — validar preview em mobile e desktop.
- Deploy na Cloudflare ainda não configurado.