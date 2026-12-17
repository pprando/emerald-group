# 03 — DESIGN SYSTEM | EMERALD GROUP

## 1. Objetivo

Este documento define o sistema visual oficial da Emerald Group.

Todas as interfaces, componentes, elementos gráficos e interações deverão respeitar as diretrizes estabelecidas neste documento.

O objetivo é construir uma identidade visual consistente, sofisticada, futurista e tecnológica.

A IA não deverá criar variações arbitrárias de identidade visual durante o desenvolvimento.

O design system deverá funcionar como referência obrigatória para toda a interface.

## 2. Conceito Visual

A identidade visual da Emerald Group deverá transmitir:

- Tecnologia avançada.
- Sofisticação.
- Inovação.
- Engenharia.
- Confiança.
- Modernidade.
- Visão de futuro.
- Estrutura empresarial.

### Direção estética

O conceito visual será baseado em uma combinação de:

- Futurismo minimalista.
- Dark interface.
- Glassmorphism.
- Elementos tridimensionais.
- Materiais translúcidos.
- Iluminação esmeralda.
- Profundidade visual.
- Geometria orgânica.
- Microinterações.

A interface deverá possuir aparência tecnológica e sofisticada, evitando o aspecto de templates genéricos de empresas de tecnologia.

### Princípio fundamental

O futurismo deverá ser transmitido principalmente pela composição, materiais, iluminação, profundidade e movimento.

Não utilizar excesso de elementos decorativos, gradientes, efeitos luminosos ou animações.

## 3. Paleta de Cores

A identidade deverá utilizar predominantemente tons escuros e verdes.

### 3.1. Cores principais

| Nome | Código | Aplicação |
|---|---|---|
| Emerald Black | `#050906` | Fundo principal |
| Deep Forest | `#09140E` | Superfícies escuras |
| Dark Emerald | `#0D2418` | Elementos secundários |
| Emerald Primary | `#00A86B` | Cor de identidade |
| Emerald Bright | `#20D98B` | Destaques e interações |
| Emerald Soft | `#8BDDB2` | Elementos sutis |
| Ice White | `#F1F5F2` | Textos principais |
| Muted Gray | `#89968D` | Textos secundários |

### 3.2. Cores complementares

| Nome | Código | Aplicação |
|---|---|---|
| Border Dark | `#1B2A20` | Bordas discretas |
| Surface Glass | `rgba(15, 35, 24, 0.55)` | Superfícies translúcidas |
| Emerald Glow | `rgba(0, 168, 107, 0.25)` | Iluminação |
| Emerald Subtle | `rgba(32, 217, 139, 0.08)` | Destaques sutis |

### 3.3. Regras de utilização

- O fundo escuro deverá predominar na interface.
- O verde esmeralda será utilizado como cor de identidade.
- O verde brilhante deverá ser reservado para destaques.
- O branco gelo será utilizado em títulos e textos principais.
- O cinza será utilizado para informações secundárias.
- Cores vibrantes não deverão competir com o conteúdo principal.

Não introduzir novas cores principais sem autorização.

## 4. Tipografia

A tipografia deverá transmitir modernidade, precisão e sofisticação.

### Família tipográfica principal

**Inter**

Utilização:

- Textos institucionais.
- Navegação.
- Botões.
- Informações gerais.
- Elementos de interface.

### Família tipográfica para títulos

**Space Grotesk**

Utilização:

- Títulos principais.
- Chamadas institucionais.
- Destaques.
- Títulos de seções.

As fontes deverão ser carregadas preferencialmente de maneira otimizada, utilizando arquivos locais quando disponíveis e licenciados adequadamente.

### Hierarquia tipográfica

| Elemento | Desktop | Mobile |
|---|---|---|
| Hero principal | 64–88px | 38–52px |
| Título de seção | 44–56px | 30–38px |
| Subtítulo | 24–30px | 20–24px |
| Texto principal | 16–18px | 15–17px |
| Texto secundário | 13–15px | 12–14px |
| Navegação | 13–15px | 14–16px |

Os valores são referências, devendo ser adaptados conforme a composição visual e a legibilidade.

### Regras tipográficas

- Evitar textos excessivamente longos.
- Utilizar hierarquia clara.
- Controlar largura dos blocos de texto.
- Priorizar boa legibilidade.
- Evitar excesso de fontes diferentes.
- Utilizar pesos tipográficos de maneira consistente.

## 5. Fundos e Superfícies

A interface deverá utilizar fundos escuros com variações sutis de profundidade.

### Fundos permitidos

- Preto esverdeado.
- Verde extremamente escuro.
- Gradientes radiais discretos.
- Variações tonais de verde e preto.

### Diretrizes

- Evitar fundos excessivamente coloridos.
- Não utilizar gradientes aleatórios.
- Não utilizar texturas pesadas.
- Preservar áreas de respiro.
- Evitar excesso de elementos visuais simultâneos.

Os gradientes deverão complementar a composição, nunca dominar a interface.

## 6. Glassmorphism

O glassmorphism será um dos recursos visuais característicos da Emerald Group.

### Características

- Transparência controlada.
- Desfoque de fundo.
- Bordas discretas.
- Reflexos sutis.
- Iluminação esmeralda.
- Sensação de profundidade.

### Referência de superfície

```css
background: rgba(15, 35, 24, 0.55);
backdrop-filter: blur(20px);
border: 1px solid rgba(139, 221, 178, 0.12);
```

### Regras de utilização

- Utilizar glassmorphism em elementos que realmente necessitem de destaque.
- Evitar aplicar transparência em todos os componentes.
- Garantir contraste adequado.
- Não utilizar desfoques excessivos.
- Evitar sobreposição de múltiplas camadas sem necessidade.
- Considerar alternativas para dispositivos com limitações de desempenho.

## 7. Bordas e Cantos

A interface deverá utilizar bordas discretas e consistentes.

### Diretrizes

- Bordas finas.
- Baixo contraste.
- Cantos arredondados moderados.
- Separadores sutis.
- Contornos com transparência.

Evitar:

- Bordas excessivamente brilhantes.
- Cantos exageradamente arredondados.
- Aparência de cartões genéricos.
- Contornos luminosos em todos os elementos.

## 8. Iluminação e Efeitos Visuais

A iluminação será utilizada para criar profundidade e destacar elementos importantes.

### Efeitos permitidos

- Emerald Glow.
- Reflexos de luz.
- Iluminação volumétrica moderada.
- Gradientes radiais.
- Brilhos localizados.
- Reflexos em materiais translúcidos.

### Regras

- A iluminação deverá ser sutil.
- Não utilizar glow em todos os componentes.
- Evitar excesso de verde saturado.
- Preservar contraste entre conteúdo e fundo.
- Utilizar iluminação para direcionar a atenção.

## 9. Elementos Tridimensionais

Os elementos 3D serão parte importante da identidade visual.

### Direção visual

Os objetos tridimensionais deverão possuir aparência sofisticada, com inspiração em:

- Cristais.
- Vidro translúcido.
- Materiais orgânicos.
- Geometrias abstratas.
- Estruturas tecnológicas.
- Partículas luminosas.

### Elementos previstos

- Núcleo tridimensional da Emerald Group.
- Partículas orbitais.
- Objetos geométricos.
- Elementos de profundidade.
- Composições abstratas.
- Materiais com transparência e reflexos.

### Regras de utilização

- Os objetos 3D deverão possuir propósito visual.
- Não utilizar modelos aleatórios apenas para preencher espaço.
- Manter consistência de materiais e iluminação.
- Evitar excesso de elementos concorrendo com os textos.
- Adaptar cenas para dispositivos móveis.
- Não comprometer performance ou legibilidade.

## 10. Componentes de Interface

Os componentes deverão possuir identidade visual consistente.

### 10.1. Botões

Características:

- Aparência minimalista.
- Contraste adequado.
- Transições suaves.
- Estados de interação definidos.
- Áreas de toque adequadas.

Estados previstos:

- Normal.
- Hover.
- Focus.
- Active.
- Disabled.

Botões principais poderão utilizar verde esmeralda como destaque.

Botões secundários deverão possuir aparência mais discreta.

### 10.2. Links

- Utilizar destaque visual moderado.
- Possuir estados de interação.
- Evitar cores inconsistentes.
- Garantir identificação clara de elementos clicáveis.

### 10.3. Navegação

O cabeçalho deverá possuir aparência minimalista e sofisticada.

Diretrizes:

- Logo à esquerda.
- Navegação organizada.
- Menu mobile compacto.
- Fundo transparente ou translúcido quando adequado.
- Comportamento responsivo.
- Estados de navegação consistentes.

### 10.4. Elementos informativos

Textos, identificações e pequenos indicadores poderão utilizar:

- Tipografia compacta.
- Letras maiúsculas em elementos de identificação.
- Espaçamento entre caracteres moderado.
- Tons de verde suave.
- Bordas discretas.

Não utilizar elementos informativos apenas como decoração.

## 11. Espaçamento e Composição

A interface deverá utilizar um sistema consistente de espaçamento.

### Escala de referência

| Token | Valor |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |
| `space-24` | 96px |

### Diretrizes

- Preservar áreas de respiro.
- Evitar conteúdo excessivamente comprimido.
- Manter alinhamentos consistentes.
- Utilizar larguras máximas de conteúdo.
- Evitar seções visualmente congestionadas.
- Adaptar espaçamentos para dispositivos móveis.

A composição deverá priorizar equilíbrio visual e hierarquia.

## 12. Animações e Microinterações

As animações deverão contribuir para a percepção de qualidade da plataforma.

### Características

- Movimentos suaves.
- Transições naturais.
- Animações de entrada.
- Efeitos de profundidade.
- Interações discretas.
- Movimento tridimensional controlado.

### Diretrizes

- Utilizar GSAP para sequências complexas.
- Utilizar CSS para transições simples.
- Evitar animações desnecessárias.
- Evitar movimentos bruscos.
- Não bloquear a navegação.
- Respeitar `prefers-reduced-motion`.
- Adaptar efeitos para dispositivos móveis.

As animações não deverão prejudicar a leitura ou a utilização da página.

## 13. Layout e Responsividade

A identidade visual deverá ser consistente em todas as resoluções.

### Mobile

- Composição vertical.
- Textos objetivos.
- Hierarquia visual clara.
- Elementos 3D adaptados.
- Navegação por toque.
- Espaçamentos adequados.
- Menor densidade de efeitos.

### Tablet

- Composição intermediária.
- Ajuste de proporções.
- Distribuição equilibrada dos elementos.
- Adaptação das cenas 3D.

### Desktop

- Maior utilização de espaço horizontal.
- Elementos visuais distribuídos.
- Experiência 3D mais completa, quando suportada.
- Composições com profundidade.
- Navegação ampliada.

Não utilizar a versão desktop como referência única para construir os layouts.

## 14. Acessibilidade Visual

A identidade futurista não poderá comprometer a acessibilidade.

Requisitos:

- Contraste adequado.
- Textos legíveis.
- Foco visível.
- Navegação por teclado.
- Identificação de links e botões.
- Alternativas para elementos visuais.
- Respeito à preferência por movimento reduzido.
- Não transmitir informações exclusivamente por cores.

Transparências e efeitos de desfoque deverão ser utilizados sem comprometer a leitura.

## 15. Consistência Visual

Todas as seções deverão compartilhar a mesma linguagem visual.

A IA deverá reutilizar os padrões definidos neste documento.

É proibido:

- Criar paletas independentes para cada seção.
- Introduzir novas famílias tipográficas sem autorização.
- Misturar estilos visuais incompatíveis.
- Aplicar gradientes indiscriminadamente.
- Utilizar glassmorphism em excesso.
- Criar componentes visualmente inconsistentes.
- Utilizar efeitos que prejudiquem a identidade institucional.

## 16. Critérios de Aprovação Visual

Uma implementação deverá ser considerada visualmente adequada quando:

- Respeitar a identidade da Emerald Group.
- Utilizar corretamente a paleta.
- Apresentar hierarquia tipográfica consistente.
- Possuir equilíbrio visual.
- Manter coerência entre as seções.
- Apresentar acabamento profissional.
- Funcionar adequadamente em dispositivos móveis.
- Não utilizar efeitos excessivos.
- Preservar legibilidade e acessibilidade.

## 17. Princípio Fundamental

O design system da Emerald Group deverá transmitir uma identidade tecnológica sofisticada, futurista e profissional.

A interface não deverá parecer um template convencional de tecnologia, nem uma demonstração exagerada de efeitos gráficos.

Cada elemento visual deverá possuir uma função dentro da experiência.

**A sofisticação da Emerald Group deverá estar na precisão dos detalhes, na qualidade da composição e na harmonia entre tecnologia, profundidade e simplicidade.**