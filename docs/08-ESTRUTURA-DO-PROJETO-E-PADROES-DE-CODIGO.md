# 08 — ESTRUTURA DO PROJETO E PADRÕES DE CÓDIGO

## 1. Objetivo

Este documento estabelece os padrões de organização, arquitetura de componentes, nomenclatura e desenvolvimento do site institucional da Emerald Group.

Seu objetivo é garantir que o código seja:

- Organizado.
- Modular.
- Reutilizável.
- Legível.
- Manutenível.
- Escalável.
- Consistente.
- Fácil de evoluir.

A implementação deverá seguir uma arquitetura simples e adequada ao escopo de um site institucional de página única.

Não criar estruturas complexas sem necessidade técnica.

---

## 2. Stack oficial

A implementação deverá utilizar:

| Tecnologia | Responsabilidade |
|---|---|
| Nuxt 4 | Framework principal |
| Vue 3 | Componentização e interface |
| TypeScript | Tipagem e segurança do código |
| Tailwind CSS | Estilização |
| Nuxt UI | Componentes de interface, quando agregarem valor |
| TresJS | Integração 3D com Vue |
| Three.js | Renderização tridimensional |
| GSAP | Animações avançadas |
| ScrollTrigger | Animações vinculadas à rolagem |
| pnpm | Gerenciamento de dependências |
| Cloudflare | Hospedagem e publicação |

A adoção de cada biblioteca deverá respeitar sua necessidade real.

Não instalar todas as dependências antecipadamente sem avaliar sua utilização.

---

## 3. Estrutura de diretórios

O projeto deverá seguir a organização recomendada pelo Nuxt 4, utilizando `app/` como diretório principal da aplicação.

Estrutura de referência:

```text
emerald-group/
│
├── app/
│   ├── assets/
│   │   ├── css/
│   │   │   └── main.css
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppFooter.vue
│   │   │   └── AppNavigation.vue
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.vue
│   │   │   ├── GroupSection.vue
│   │   │   ├── CompaniesSection.vue
│   │   │   ├── CapabilitiesSection.vue
│   │   │   ├── VisionSection.vue
│   │   │   └── ContactSection.vue
│   │   │
│   │   ├── ui/
│   │   │   ├── AppButton.vue
│   │   │   ├── SectionHeading.vue
│   │   │   └── GlassCard.vue
│   │   │
│   │   ├── visual/
│   │   │   ├── BackgroundEffects.vue
│   │   │   └── ScrollIndicator.vue
│   │   │
│   │   └── three/
│   │       ├── EmeraldScene.vue
│   │       ├── EmeraldObject.vue
│   │       └── SceneFallback.vue
│   │
│   ├── composables/
│   │   ├── useMotionPreference.ts
│   │   ├── useScrollAnimations.ts
│   │   └── useDeviceCapability.ts
│   │
│   ├── layouts/
│   │   └── default.vue
│   │
│   ├── pages/
│   │   └── index.vue
│   │
│   ├── plugins/
│   │   └── animations.client.ts
│   │
│   ├── utils/
│   │   └── animations.ts
│   │
│   └── app.vue
│
├── public/
│   ├── images/
│   ├── icons/
│   └── models/
│
├── docs/
│   ├── 00-VISAO-GERAL.md
│   ├── 01-ESCOPO-FUNCIONAL.md
│   ├── 02-ARQUITETURA-TECNICA.md
│   ├── 03-DESIGN-SYSTEM.md
│   ├── 04-IDENTIDADE-VISUAL.md
│   ├── 05-CONTEUDO-INSTITUCIONAL.md
│   ├── 06-EXPERIENCIA-E-ANIMACOES.md
│   ├── 07-SEO-E-PERFORMANCE.md
│   └── 08-ESTRUTURA-DO-PROJETO-E-PADROES-DE-CODIGO.md
│
├── AGENTS.md
├── nuxt.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── .gitignore
```

A estrutura é uma referência inicial. A IA poderá adaptá-la quando existir uma justificativa técnica, desde que preserve a organização e as responsabilidades de cada diretório.

Não criar arquivos vazios apenas para reproduzir a árvore.

---

## 4. Responsabilidade dos diretórios

### 4.1. app/assets

Armazena recursos processados pelo sistema de build.

Utilizar para:

- Arquivos CSS.
- Fontes locais.
- Imagens utilizadas pela interface.
- Recursos que precisam passar pelo processamento do Nuxt.

### 4.2. app/components

Armazena os componentes reutilizáveis da interface.

A organização deverá separar componentes por responsabilidade.

#### layout

Elementos estruturais da página:

- Cabeçalho.
- Navegação.
- Rodapé.

#### sections

Componentes correspondentes às seções institucionais.

Cada seção deverá possuir responsabilidade visual e estrutural própria.

#### ui

Componentes básicos e reutilizáveis:

- Botões.
- Títulos de seção.
- Cards.
- Elementos de interface.

#### visual

Elementos decorativos e recursos visuais que não pertencem diretamente ao conteúdo institucional.

#### three

Componentes responsáveis pela experiência tridimensional.

A lógica do Three.js deverá permanecer isolada dos componentes institucionais.

### 4.3. app/composables

Armazena lógicas reutilizáveis da aplicação.

Exemplos:

- Preferência por movimento reduzido.
- Controle de animações.
- Identificação de capacidades do dispositivo.
- Comportamentos reutilizados entre componentes.

Não criar composables para funcionalidades utilizadas uma única vez sem necessidade.

### 4.4. app/layouts

Armazena layouts compartilhados da aplicação.

O layout principal deverá organizar a estrutura geral do site.

### 4.5. app/pages

Contém as páginas reconhecidas pelo roteamento do Nuxt.

Neste projeto, deverá existir apenas:

`index.vue`

Essa página será responsável por organizar as seções institucionais.

Não criar páginas independentes para Emerald Health e Emerald Systems.

### 4.6. app/plugins

Armazena inicializações de bibliotecas e integrações necessárias ao funcionamento da aplicação.

Plugins que dependem do navegador deverão utilizar o sufixo `.client.ts`.

Não utilizar plugins para lógica que poderia permanecer dentro de um componente ou composable.

### 4.7. app/utils

Armazena funções auxiliares independentes da interface.

Exemplos:

- Funções matemáticas.
- Cálculos de animação.
- Funções de formatação.
- Operações utilitárias.

Não transformar esse diretório em um local genérico para qualquer código.

### 4.8. public

Armazena recursos públicos acessíveis diretamente por URL.

Exemplos:

- Favicon.
- Ícones.
- Imagens estáticas.
- Modelos tridimensionais.
- Recursos que não precisam passar pelo processamento do build.

---

## 5. Organização da página principal

O arquivo `app/pages/index.vue` deverá funcionar como ponto de composição da página institucional.

Sua responsabilidade será organizar as seções e não concentrar toda a implementação visual.

Exemplo conceitual:

```vue
<template>
  <main>
    <HeroSection />
    <GroupSection />
    <CompaniesSection />
    <CapabilitiesSection />
    <VisionSection />
    <ContactSection />
  </main>
</template>
```

A estrutura final poderá incluir elementos adicionais de layout, como cabeçalho e rodapé, desde que permaneça coerente com a arquitetura.

Não implementar toda a página em um único arquivo Vue.

---

## 6. Padrões de nomenclatura

A nomenclatura deverá seguir um padrão único.

### Arquivos Vue

Utilizar PascalCase.

Exemplos:

- `HeroSection.vue`
- `AppHeader.vue`
- `EmeraldScene.vue`
- `CompanyCard.vue`

### Composables

Utilizar camelCase com prefixo `use`.

Exemplos:

- `useMotionPreference.ts`
- `useScrollAnimations.ts`
- `useDeviceCapability.ts`

### Utilitários

Utilizar camelCase.

Exemplos:

- `animations.ts`
- `formatDate.ts`
- `mathUtils.ts`

### Variáveis e funções

Utilizar camelCase.

Exemplos:

- `isMobile`
- `activeSection`
- `handleNavigation`
- `initializeScene`

### Constantes

Utilizar nomes descritivos.

Exemplos:

- `ANIMATION_DURATION`
- `EMERALD_COLORS`
- `SCROLL_THRESHOLD`

### CSS e Tailwind

Priorizar classes utilitárias do Tailwind.

Evitar criar nomes de classes personalizados quando uma composição de utilitários atender adequadamente à necessidade.

---

## 7. Padrões Vue e Nuxt

### Composition API

Utilizar Composition API com `<script setup lang="ts">`.

Exemplo:

```vue
<script setup lang="ts">
const isVisible = ref(false)

function showContent() {
  isVisible.value = true
}
</script>

<template>
  <section>
    <div v-if="isVisible">
      Conteúdo institucional
    </div>
  </section>
</template>
```

### TypeScript

Utilizar TypeScript em toda a lógica nova da aplicação.

Diretrizes:

- Definir tipos quando necessário.
- Evitar `any`.
- Utilizar interfaces ou tipos para estruturas complexas.
- Evitar conversões de tipo sem justificativa.
- Aproveitar a inferência de tipos quando ela for suficiente.

### Componentização

Cada componente deverá possuir uma responsabilidade clara.

Evitar:

- Componentes excessivamente grandes.
- Lógica duplicada.
- Dependências desnecessárias.
- Mistura de responsabilidades.
- Componentes genéricos sem necessidade real.

### Comunicação entre componentes

Priorizar:

- Props.
- Emits.
- Composables quando houver lógica compartilhada.

Não criar gerenciamento global de estado sem necessidade.

---

## 8. Padrões de estilização

### Tailwind CSS

O Tailwind deverá ser a ferramenta principal de estilização.

Diretrizes:

- Utilizar classes utilitárias.
- Manter consistência com o Design System.
- Priorizar layouts responsivos.
- Evitar estilos duplicados.
- Evitar valores arbitrários quando existir um token adequado.
- Não criar sistemas paralelos de estilização.

### CSS personalizado

Utilizar CSS personalizado somente quando necessário.

Exemplos:

- Efeitos tridimensionais.
- Animações complexas.
- Propriedades avançadas.
- Ajustes específicos de renderização.
- Recursos que não sejam adequadamente representados pelo Tailwind.

Não criar arquivos CSS globais para reproduzir funcionalidades já disponíveis no Tailwind.

### Responsividade

Adotar abordagem mobile-first.

As classes responsivas deverão seguir os breakpoints definidos no projeto.

Não desenvolver exclusivamente para desktop e adaptar o layout somente ao final.

---

## 9. Padrões de animação

As animações deverão permanecer organizadas e independentes da estrutura principal.

### CSS

Utilizar para:

- Hover.
- Focus.
- Transições simples.
- Microinterações.
- Estados visuais.

### GSAP

Utilizar para:

- Sequências complexas.
- Animações coordenadas.
- ScrollTrigger.
- Movimentos sincronizados.

### Three.js / TresJS

Utilizar exclusivamente para recursos tridimensionais.

### Regras

- Não duplicar animações em CSS e GSAP sem necessidade.
- Evitar inicializações repetidas.
- Encerrar animações ao desmontar componentes.
- Respeitar `prefers-reduced-motion`.
- Evitar dependência entre animações e conteúdo essencial.

---

## 10. Gerenciamento de dependências

O gerenciador oficial será o pnpm.

### Regras

- Utilizar `pnpm install` para instalar dependências.
- Utilizar `pnpm add` para adicionar pacotes.
- Utilizar `pnpm remove` para remover pacotes.
- Versionar `pnpm-lock.yaml`.
- Não misturar npm, yarn e pnpm.
- Evitar dependências duplicadas.
- Não instalar bibliotecas sem justificativa.

Antes de adicionar uma dependência, avaliar se o recurso já pode ser implementado com as tecnologias existentes.

---

## 11. Tratamento de erros

A aplicação deverá possuir tratamento adequado para situações inesperadas.

Exemplos:

- Falha no carregamento de modelos 3D.
- Falha na inicialização do WebGL.
- Recurso visual indisponível.
- Erro em bibliotecas de animação.

### Diretrizes

- Não deixar a página inutilizável.
- Utilizar alternativas visuais quando necessário.
- Evitar erros silenciosos.
- Registrar informações úteis durante o desenvolvimento.
- Não exibir detalhes técnicos internos ao visitante.

A falha de um recurso visual não deverá impedir o acesso ao conteúdo institucional.

---

## 12. Segurança e boas práticas

Mesmo sem backend, a aplicação deverá seguir boas práticas.

- Não inserir credenciais no código.
- Não expor tokens.
- Evitar HTML dinâmico inseguro.
- Não utilizar `v-html` sem necessidade e sanitização adequada.
- Manter dependências atualizadas.
- Não incluir informações privadas nos arquivos públicos.
- Evitar scripts de terceiros desnecessários.

Não implementar autenticação, banco de dados ou APIs próprias.

---

## 13. Qualidade e manutenção

O código deverá ser desenvolvido com atenção à manutenção futura.

### Requisitos

- Evitar duplicação.
- Utilizar nomes descritivos.
- Manter arquivos organizados.
- Separar lógica e apresentação quando fizer sentido.
- Remover código não utilizado.
- Evitar abstrações desnecessárias.
- Manter consistência de formatação.
- Garantir que os componentes possuam responsabilidades bem definidas.

### Comentários

Não adicionar comentários desnecessários.

O código deverá ser compreensível por meio de nomenclatura e organização.

Comentários deverão ser utilizados somente quando explicarem uma decisão técnica ou comportamento que não seja evidente.

---

## 14. Scripts do projeto

O `package.json` deverá disponibilizar scripts adequados ao desenvolvimento e à publicação.

Exemplo de referência:

```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "preview": "nuxt preview",
    "typecheck": "nuxt typecheck"
  }
}
```

Os scripts deverão ser ajustados conforme as dependências e o ambiente de publicação.

Não adicionar comandos que não sejam utilizados.

---

## 15. Verificações antes de concluir uma implementação

Após cada etapa de desenvolvimento, executar as verificações pertinentes.

### Verificações técnicas

- Instalação de dependências.
- Typecheck.
- Build de produção.
- Verificação de erros no console.
- Verificação de responsividade.
- Teste de navegação.
- Teste de animações.
- Teste de fallback 3D.

### Verificações de código

- Ausência de imports não utilizados.
- Ausência de variáveis desnecessárias.
- Ausência de componentes duplicados.
- Tipagem adequada.
- Organização dos arquivos.
- Compatibilidade com SSR.

Não considerar uma funcionalidade concluída apenas porque aparece corretamente em uma visualização local.

---

## 16. Restrições arquiteturais

A IA deverá respeitar rigorosamente as seguintes restrições:

1. Não implementar backend próprio.
2. Não criar banco de dados.
3. Não adicionar Cloudflare D1.
4. Não adicionar Cloudflare R2 sem necessidade aprovada.
5. Não implementar autenticação.
6. Não implementar painel administrativo.
7. Não implementar CMS.
8. Não criar páginas independentes para as empresas.
9. Não criar sistemas de gerenciamento de conteúdo.
10. Não criar abstrações complexas sem necessidade.
11. Não instalar dependências sem justificativa.
12. Não modificar a stack principal sem autorização.

---

## 17. Critérios de conclusão

A arquitetura será considerada adequada quando:

1. A estrutura de diretórios estiver organizada.
2. Os componentes possuírem responsabilidades claras.
3. A página principal estiver organizada por seções.
4. Os componentes tridimensionais estiverem isolados.
5. As animações estiverem organizadas.
6. O TypeScript estiver aplicado corretamente.
7. A estilização seguir o Design System.
8. O projeto utilizar pnpm.
9. O build de produção funcionar.
10. Não existirem dependências desnecessárias.
11. Não existirem funcionalidades fora do escopo.

---

## 18. Diretriz final

A arquitetura deverá ser simples, organizada e preparada para evolução.

O objetivo não é construir uma estrutura complexa, mas garantir que a Emerald Group possua uma base técnica consistente para uma experiência institucional de alto nível.

**Princípio central:**

Código organizado permite que a experiência evolua sem transformar a aplicação em uma estrutura difícil de manter.