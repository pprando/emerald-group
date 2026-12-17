# 02 — ARQUITETURA TÉCNICA | EMERALD GROUP

## 1. Objetivo do Documento

Este documento define a arquitetura técnica, as tecnologias, os padrões de desenvolvimento e as diretrizes de implementação da plataforma institucional da Emerald Group.

Seu objetivo é estabelecer uma estrutura organizada, performática, escalável e adequada à construção de uma experiência digital futurista, com recursos tridimensionais e animações.

Todas as decisões técnicas deverão respeitar este documento e as demais especificações do projeto.

## 2. Visão Geral da Arquitetura

A plataforma será desenvolvida utilizando Nuxt 4, Vue 3 e TypeScript.

A arquitetura será baseada em componentes reutilizáveis, separação de responsabilidades e organização modular.

O projeto será exclusivamente uma aplicação institucional pública.

Não haverá backend próprio, banco de dados, autenticação ou painel administrativo nesta etapa.

### Princípios arquiteturais

- Simplicidade estrutural.
- Componentização.
- Separação de responsabilidades.
- Reutilização de código.
- Performance como prioridade.
- Carregamento progressivo.
- Tipagem consistente.
- Baixo acoplamento.
- Facilidade de manutenção.
- Compatibilidade com diferentes dispositivos.

Não criar camadas arquiteturais sem necessidade real.

## 3. Stack Tecnológica Obrigatória

### 3.1. Framework principal

**Nuxt 4**

Responsável pela estrutura da aplicação, roteamento, renderização, otimização e organização do projeto.

Utilizar os recursos nativos do framework sempre que possível.

### 3.2. Interface e componentes

**Vue 3**

Utilizar Composition API e Single File Components.

Priorizar componentes reutilizáveis, organizados de acordo com suas responsabilidades.

**TypeScript**

Utilização obrigatória para tipagem, contratos de dados, propriedades de componentes e lógica da aplicação.

**Tailwind CSS**

Responsável pela estilização e construção dos layouts.

Priorizar classes utilitárias e evitar CSS global desnecessário.

**Nuxt UI**

Utilizar quando seus componentes agregarem valor real à implementação.

Não utilizar componentes da biblioteca indiscriminadamente quando uma implementação específica for mais adequada à identidade visual do projeto.

### 3.3. Experiência tridimensional

**TresJS / Three.js**

Responsáveis pela construção dos elementos tridimensionais da plataforma.

Aplicações previstas:

- Objetos 3D.
- Núcleo visual da Emerald Group.
- Partículas.
- Materiais e iluminação.
- Cenas tridimensionais.
- Animações de objetos.
- Interações visuais.

A implementação deverá priorizar cenas leves e controladas.

### 3.4. Animações

**GSAP**

Responsável pelas animações e interações avançadas da interface.

Aplicações previstas:

- Animações de entrada.
- Transições entre elementos.
- Animações vinculadas à rolagem.
- Animações de texto.
- Movimento de elementos visuais.
- Sequências de animação.
- Interações de interface.

Utilizar ScrollTrigger somente quando necessário.

Evitar animações excessivas ou que prejudiquem a navegação.

### 3.5. Rolagem e navegação

**Lenis**

Sua utilização será opcional e dependerá de justificativa técnica.

Caso utilizado, deverá preservar a experiência de navegação mobile, a acessibilidade e o comportamento esperado de rolagem.

A rolagem nativa deverá ser priorizada quando oferecer melhor desempenho ou compatibilidade.

### 3.6. Gerenciador de pacotes

**pnpm**

Será utilizado como gerenciador oficial de dependências.

Não utilizar npm ou yarn para instalar ou gerenciar dependências do projeto.

## 4. Organização de Diretórios

A aplicação deverá seguir a estrutura do Nuxt 4, utilizando a pasta `app/` como diretório principal da interface.

Estrutura de referência:

```text
emerald-homepage/
│
├── app/
│   ├── assets/
│   │   ├── css/
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   ├── visual/
│   │   └── three/
│   │
│   ├── composables/
│   │
│   ├── layouts/
│   │
│   ├── pages/
│   │   └── index.vue
│   │
│   ├── plugins/
│   │
│   ├── utils/
│   │
│   └── app.vue
│
├── docs/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── models/
│
├── AGENTS.md
├── nuxt.config.ts
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

A estrutura apresentada é uma referência organizacional.

A IA deverá analisar a estrutura existente antes de criar diretórios ou arquivos.

Não criar pastas vazias ou estruturas antecipadas sem necessidade.

### Responsabilidade dos diretórios

**components/layout/**

Componentes estruturais compartilhados, como cabeçalho, navegação e rodapé.

**components/sections/**

Seções independentes da página institucional, como Hero, apresentação do grupo, empresas, atuação, visão e contato.

**components/ui/**

Componentes visuais reutilizáveis, como botões, elementos de navegação, textos e elementos de interface.

**components/visual/**

Elementos gráficos, composições visuais e recursos decorativos.

**components/three/**

Componentes responsáveis pelas cenas, objetos e experiências tridimensionais.

**composables/**

Lógicas reutilizáveis relacionadas à interface, interações e comportamento da aplicação.

**layouts/**

Estruturas de layout compartilhadas.

**pages/**

Páginas e pontos de entrada do Nuxt.

A página institucional principal deverá estar em `app/pages/index.vue`.

**plugins/**

Integrações que realmente necessitem de inicialização por meio do sistema de plugins do Nuxt.

**utils/**

Funções auxiliares reutilizáveis e independentes.

## 5. Arquitetura da Interface

A plataforma será estruturada como uma única página institucional.

A página principal deverá funcionar como composição de seções independentes.

Estrutura conceitual:

```text
app/pages/index.vue
    |
    ├── AppHeader
    |
    ├── HeroSection
    |
    ├── GroupSection
    |
    ├── CompaniesSection
    |
    ├── ExpertiseSection
    |
    ├── VisionSection
    |
    ├── ContactSection
    |
    └── AppFooter
```

Cada seção deverá possuir responsabilidade visual e funcional bem definida.

Evitar concentrar toda a interface em um único componente extenso.

Evitar também fragmentar excessivamente a aplicação em componentes pequenos sem necessidade.

## 6. Renderização e Carregamento

A renderização deverá priorizar uma boa experiência inicial, especialmente em dispositivos móveis.

### Diretrizes

- Utilizar SSR ou pré-renderização quando adequado.
- Evitar dependência desnecessária de JavaScript para apresentar conteúdo institucional.
- Garantir que os principais textos estejam disponíveis para mecanismos de busca.
- Evitar que a página dependa da inicialização do WebGL para apresentar seu conteúdo.
- Carregar recursos pesados progressivamente.
- Priorizar o conteúdo visível inicialmente.
- Evitar carregamentos desnecessários.

### Recursos exclusivos do navegador

Bibliotecas e recursos que dependam de APIs do navegador, WebGL ou DOM deverão ser inicializados somente no ambiente cliente.

Componentes tridimensionais deverão ser carregados de maneira compatível com SSR, utilizando carregamento client-side quando necessário.

Não acessar `window`, `document` ou APIs exclusivas do navegador durante a renderização no servidor.

## 7. Arquitetura 3D

A experiência tridimensional deverá ser implementada de maneira independente da estrutura principal da página.

### Organização

- Manter cenas 3D separadas dos componentes institucionais.
- Evitar misturar regras de negócio com lógica gráfica.
- Centralizar configurações reutilizáveis quando necessário.
- Controlar o ciclo de vida das cenas.
- Liberar recursos gráficos quando os componentes forem desmontados.
- Evitar criação desnecessária de geometrias e materiais.
- Reutilizar recursos quando tecnicamente apropriado.

### Estratégia de implementação

A experiência 3D deverá possuir diferentes níveis de complexidade:

**Nível completo**

Para dispositivos com capacidade gráfica adequada.

- Partículas.
- Iluminação.
- Materiais.
- Animações.
- Efeitos visuais complementares.

**Nível reduzido**

Para dispositivos com capacidade intermediária ou limitações de desempenho.

- Menos partículas.
- Menor resolução de renderização.
- Menos efeitos de pós-processamento.
- Animações simplificadas.

**Nível alternativo**

Para dispositivos incompatíveis ou usuários que prefiram movimento reduzido.

- Composição visual estática.
- Imagens ou elementos previamente renderizados.
- Ausência de dependência do WebGL.

A capacidade gráfica deverá ser considerada em conjunto com as condições reais de execução, não apenas pelo tipo de dispositivo.

## 8. Arquitetura de Animações

As animações deverão possuir organização e controle centralizados sempre que necessário.

### Diretrizes

- Utilizar GSAP para animações complexas.
- Utilizar CSS para transições simples.
- Evitar múltiplas bibliotecas com responsabilidades sobrepostas.
- Controlar animações vinculadas à rolagem.
- Limpar timelines e eventos ao desmontar componentes.
- Evitar animações que provoquem mudanças inesperadas de layout.
- Priorizar transformações e propriedades adequadas à renderização.
- Respeitar `prefers-reduced-motion`.

A utilização de animações deverá possuir propósito visual ou funcional.

Não implementar efeitos apenas para aumentar a quantidade de movimento na interface.

## 9. Estratégia de Performance

A performance deverá ser considerada desde o início do desenvolvimento.

### 9.1. Imagens

- Utilizar formatos modernos, como WebP e AVIF.
- Dimensionar imagens de acordo com sua utilização.
- Evitar imagens excessivamente grandes.
- Utilizar carregamento progressivo.
- Aplicar lazy loading em imagens fora da área inicial.
- Priorizar o carregamento dos recursos visuais principais.

### 9.2. JavaScript

- Evitar dependências desnecessárias.
- Reduzir o JavaScript enviado inicialmente.
- Utilizar carregamento sob demanda.
- Evitar componentes pesados sem necessidade.
- Separar recursos 3D do carregamento inicial sempre que possível.

### 9.3. Renderização

- Evitar atualizações desnecessárias de componentes.
- Controlar watchers e efeitos reativos.
- Evitar cálculos pesados durante a renderização.
- Utilizar estratégias adequadas de carregamento.

### 9.4. Recursos gráficos

- Limitar pixel ratio.
- Controlar quantidade de partículas.
- Evitar sombras e reflexos desnecessários.
- Reduzir efeitos de pós-processamento em dispositivos limitados.
- Pausar ou reduzir animações quando a página estiver em segundo plano.
- Evitar manter cenas 3D ativas quando não estiverem sendo utilizadas.

## 10. Responsividade e Mobile-First

Toda a implementação visual deverá seguir a abordagem mobile-first.

A interface deverá ser planejada inicialmente para telas pequenas e progressivamente adaptada para resoluções maiores.

### Diretrizes

- Utilizar breakpoints de maneira consistente.
- Evitar dimensões fixas desnecessárias.
- Priorizar layouts flexíveis.
- Adaptar hierarquia visual conforme a resolução.
- Evitar dependência de hover.
- Garantir áreas de toque adequadas.
- Considerar dispositivos com diferentes proporções de tela.
- Evitar rolagem horizontal involuntária.

A versão mobile deverá possuir composição própria quando necessário, não sendo apenas uma redução proporcional do desktop.

## 11. SEO e Metadados

A plataforma deverá possuir configuração de SEO técnico.

Recursos previstos:

- Título institucional.
- Meta description.
- Open Graph.
- Favicon.
- URLs canônicas.
- Sitemap XML.
- Robots.txt.
- Metadados adequados para compartilhamento.
- Estrutura semântica HTML.
- Hierarquia correta de títulos.

Os metadados deverão representar a Emerald Group como grupo de incorporação e desenvolvimento de empresas focado em tecnologia.

Não utilizar informações comerciais ou institucionais fictícias.

## 12. Segurança

Por se tratar de uma plataforma institucional sem backend próprio, a superfície de ataque será reduzida.

Ainda assim, deverão ser observadas as seguintes diretrizes:

- Não armazenar credenciais no código.
- Não publicar tokens ou chaves privadas.
- Não inserir informações sensíveis em arquivos públicos.
- Evitar dependências desconhecidas.
- Manter dependências atualizadas.
- Validar URLs externas quando aplicável.
- Utilizar políticas adequadas de segurança para recursos externos.
- Evitar conteúdo HTML não confiável.
- Configurar cabeçalhos de segurança quando suportados pela infraestrutura de publicação.

Não criar mecanismos de autenticação ou armazenamento de dados sem aprovação e alteração do escopo.

## 13. Testes e Validação

O projeto deverá possuir validações técnicas durante o desenvolvimento.

### Verificações obrigatórias

- Build de produção.
- Verificação de tipos TypeScript.
- Lint.
- Responsividade.
- Navegação.
- Carregamento de imagens.
- Compatibilidade da experiência 3D.
- Comportamento sem WebGL.
- Preferência por movimento reduzido.
- Verificação de erros no console.

Testes automatizados de interface poderão ser introduzidos mediante necessidade e aprovação da dependência correspondente.

Nunca declarar uma validação como concluída sem sua execução.

## 14. Infraestrutura e Publicação

A aplicação deverá ser preparada para publicação na infraestrutura Cloudflare.

A estratégia de renderização e implantação deverá ser definida considerando a compatibilidade entre a versão do Nuxt, o Nitro e o ambiente de hospedagem escolhido.

A prioridade será uma publicação simples, estável e com boa distribuição de conteúdo.

Não implementar Cloudflare D1, R2, Workers como backend de negócio ou serviços adicionais sem necessidade comprovada.

Não adicionar infraestrutura que não tenha uma função concreta dentro do escopo institucional.

## 15. Gerenciamento de Dependências

Toda dependência deverá possuir uma justificativa técnica.

Antes de adicionar qualquer biblioteca:

1. Verificar se o Nuxt ou Vue já oferecem uma solução nativa.
2. Verificar se alguma dependência existente atende à necessidade.
3. Avaliar impacto no bundle.
4. Avaliar manutenção e compatibilidade.
5. Apresentar a justificativa.
6. Aguardar autorização.

É proibido instalar dependências por iniciativa própria.

O arquivo `pnpm-lock.yaml` deverá ser mantido atualizado e versionado.

## 16. Padrões de Código

- Utilizar TypeScript.
- Utilizar Composition API.
- Priorizar componentes com responsabilidades bem definidas.
- Manter nomenclaturas consistentes.
- Evitar duplicação de código.
- Evitar lógica complexa diretamente nos templates.
- Utilizar composables quando houver lógica reutilizável.
- Preferir recursos nativos do Nuxt.
- Evitar comentários desnecessários.
- Não utilizar soluções complexas para problemas simples.

O código deverá ser legível, previsível e fácil de manter.

## 17. Controle de Alterações Arquiteturais

Qualquer mudança relevante na arquitetura deverá ser previamente apresentada para aprovação.

São consideradas mudanças relevantes:

- Substituição do framework.
- Alteração da stack principal.
- Inclusão de novas bibliotecas importantes.
- Introdução de backend.
- Introdução de banco de dados.
- Mudança na estratégia de renderização.
- Alteração estrutural significativa dos diretórios.
- Inclusão de infraestrutura adicional.

A IA não possui autonomia para modificar essas decisões.

## 18. Princípio Arquitetural Final

A arquitetura da Emerald Group deverá priorizar uma experiência institucional de alto nível, mantendo equilíbrio entre sofisticação visual, desempenho e simplicidade técnica.

A complexidade da implementação deverá estar concentrada nos elementos que realmente agregam valor à experiência, principalmente na composição visual, nas animações e nos recursos tridimensionais.

**A arquitetura deverá servir à experiência do produto, nunca se tornar uma complexidade desnecessária para ele.**