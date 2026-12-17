# 06 — EXPERIÊNCIA E ANIMAÇÕES

## 1. Objetivo

Este documento define as diretrizes de experiência, animações, interações e recursos tridimensionais do site institucional da Emerald Group.

O objetivo é construir uma experiência digital futurista, tecnológica e sofisticada, utilizando movimento, profundidade e interação como elementos de identidade.

A experiência deverá transmitir:

- Tecnologia.
- Precisão.
- Evolução.
- Sofisticação.
- Profundidade.
- Modernidade.
- Continuidade.

O site deverá oferecer uma experiência visual marcante, sem comprometer a velocidade, a acessibilidade ou a facilidade de navegação.

---

## 2. Conceito da experiência

A experiência deverá seguir o conceito:

**Tecnologia em movimento. Estrutura em evolução.**

A navegação deverá proporcionar uma sensação de continuidade entre as seções, como se o visitante estivesse explorando um ambiente digital integrado.

A experiência poderá utilizar:

- Elementos tridimensionais.
- Animações baseadas em rolagem.
- Transições suaves.
- Efeitos de profundidade.
- Iluminação dinâmica.
- Movimentos sutis de elementos gráficos.
- Microinterações.
- Efeitos de entrada e saída de conteúdo.

A implementação deverá manter equilíbrio entre impacto visual e simplicidade de utilização.

Não utilizar animações apenas para preencher espaços vazios.

Cada movimento deverá possuir uma função estética ou funcional.

---

## 3. Experiência inicial — Hero

### Objetivo

Criar uma primeira impressão marcante, apresentando a Emerald Group por meio de uma composição visual tridimensional.

O Hero será a principal experiência visual do site.

### Composição

A seção deverá apresentar:

- Identidade Emerald Group.
- Assinatura TECHNOLOGY GROUP.
- Título institucional.
- Descrição principal.
- Elemento 3D central ou de destaque.
- Indicação de continuidade da página.

### Elemento tridimensional

O elemento principal deverá funcionar como representação visual da identidade tecnológica do grupo.

Direção artística recomendada:

- Geometria abstrata.
- Estruturas facetadas.
- Cristal tridimensional.
- Materiais translúcidos.
- Reflexos esmeralda.
- Iluminação suave.
- Sensação de profundidade.

O objeto poderá apresentar movimentos lentos e contínuos.

### Animação de entrada

A entrada inicial deverá ser progressiva:

1. Apresentação do fundo e da iluminação.
2. Entrada do elemento tridimensional.
3. Revelação da identidade institucional.
4. Entrada do título.
5. Entrada da descrição.
6. Apresentação da indicação de rolagem.

A sequência deverá ser curta, evitando obrigar o visitante a esperar para acessar o conteúdo.

Não implementar telas de carregamento longas ou introduções que bloqueiem a navegação.

---

## 4. Comportamento do elemento 3D

O elemento tridimensional deverá ser desenvolvido utilizando Three.js ou TresJS.

A implementação deverá ser isolada em componentes específicos.

### Comportamento padrão

O objeto poderá apresentar:

- Rotação lenta.
- Movimento vertical suave.
- Pequenas alterações de orientação.
- Reflexos dinâmicos.
- Variações sutis de iluminação.
- Resposta limitada à interação do cursor.

Os movimentos deverão ser contínuos e discretos.

### Interação com o cursor

Em dispositivos com mouse, o objeto poderá responder à posição do cursor.

Exemplos:

- Pequena alteração de rotação.
- Ajuste de perspectiva.
- Movimento de iluminação.
- Deslocamento sutil.

A interação não deverá causar movimentos bruscos.

### Interação com a rolagem

Durante a navegação, o objeto poderá:

- Alterar sua posição.
- Modificar sua escala.
- Reduzir sua intensidade visual.
- Desaparecer progressivamente.
- Servir como transição visual para a próxima seção.

O comportamento deverá ser planejado para que o objeto não concorra com os conteúdos seguintes.

### Restrições

- Não utilizar múltiplas cenas 3D pesadas simultaneamente.
- Não manter renderização contínua quando o objeto estiver fora da área visível, sempre que tecnicamente possível.
- Não utilizar modelos tridimensionais excessivamente complexos.
- Não utilizar partículas em quantidade exagerada.
- Não bloquear interações da página.
- Não permitir que o objeto cubra textos ou botões.
- Não depender do 3D para transmitir informações essenciais.

---

## 5. Animações durante a rolagem

A navegação deverá utilizar animações baseadas na posição de rolagem da página.

O GSAP com ScrollTrigger poderá ser utilizado para controlar sequências mais elaboradas.

### Comportamentos desejados

- Entrada progressiva dos títulos.
- Revelação de textos.
- Aparecimento de elementos gráficos.
- Movimentos suaves de profundidade.
- Transições entre composições visuais.
- Alteração gradual de opacidade.
- Pequenos deslocamentos de elementos.

### Diretrizes

As animações deverão respeitar a hierarquia do conteúdo.

O título deverá aparecer antes ou junto da descrição, nunca depois de elementos secundários sem justificativa visual.

Evitar animações que escondam conteúdo por tempo excessivo.

A rolagem deverá continuar natural e previsível.

### Scroll-driven animations

Algumas animações poderão acompanhar diretamente a rolagem.

Exemplos:

- Um elemento geométrico acompanha parte da rolagem.
- Uma composição muda gradualmente de posição.
- Um objeto tridimensional reduz sua escala.
- Elementos visuais aparecem conforme as seções entram na área visível.

Esses efeitos deverão ser utilizados seletivamente.

Não transformar toda a página em uma sequência de animações controladas pela rolagem.

---

## 6. Experiência entre seções

A página deverá apresentar continuidade visual sem parecer uma sequência de páginas independentes.

Cada seção deverá possuir identidade própria, mas compartilhar elementos visuais com as demais.

### 6.1. Hero → O Grupo

A transição deverá reduzir gradualmente o protagonismo do elemento 3D e direcionar a atenção para a apresentação institucional.

A mudança deverá ser suave, sem cortes abruptos.

### 6.2. O Grupo → Empresas

A transição deverá preparar visualmente a apresentação da Emerald Health e da Emerald Systems.

Poderão ser utilizados elementos geométricos, linhas ou conexões para representar a estrutura empresarial.

### 6.3. Empresas → Atuação

A transição deverá reforçar a relação entre as especializações das empresas e as capacidades tecnológicas do grupo.

### 6.4. Atuação → Visão

A experiência poderá apresentar uma mudança gradual de composição, com maior utilização de profundidade e elementos abstratos.

### 6.5. Visão → Contato

A transição deverá ser mais discreta, conduzindo o visitante naturalmente para a seção de contato.

---

## 7. Animações das empresas

As apresentações da Emerald Health e Emerald Systems deverão possuir interações próprias, mantendo consistência com a identidade do grupo.

### Emerald Health

A linguagem visual poderá explorar:

- Fluxos de dados.
- Conexões.
- Geometrias organizadas.
- Movimentos lineares.
- Elementos que representem integração e inteligência.

As animações deverão transmitir precisão, confiança e organização.

### Emerald Systems

A linguagem visual poderá explorar:

- Estruturas geométricas.
- Elementos modulares.
- Linhas de conexão.
- Formas que se organizam.
- Composições técnicas.

As animações deverão transmitir engenharia, estrutura e capacidade de construção.

### Regras

- Não utilizar animações excessivamente diferentes entre as duas empresas.
- Manter a mesma qualidade visual.
- Evitar efeitos decorativos sem relação com cada especialização.
- Não transformar as apresentações em jogos ou experiências complexas.

---

## 8. Microinterações

Os elementos interativos deverão apresentar respostas visuais discretas.

### Botões

Possíveis comportamentos:

- Alteração suave de luminosidade.
- Pequeno deslocamento.
- Mudança de cor.
- Transição de borda.
- Feedback visual ao pressionar.

### Links

Possíveis comportamentos:

- Mudança de cor.
- Indicador de navegação.
- Transição de opacidade.
- Pequeno movimento de ícone.

### Elementos visuais

Cards e elementos gráficos poderão apresentar:

- Elevação discreta.
- Alteração de iluminação.
- Mudança de borda.
- Pequeno efeito de profundidade.

### Regras

Toda interação deverá apresentar feedback visual coerente.

Evitar movimentos exagerados, escalas bruscas e efeitos que dificultem a leitura.

Não aplicar efeitos de hover como único meio de acesso a informações, pois dispositivos móveis não possuem o mesmo comportamento de cursor.

---

## 9. Cursor e efeitos de ponteiro

Um cursor personalizado poderá ser considerado como recurso complementar.

Entretanto, a implementação deverá respeitar as convenções de navegação.

### Diretrizes

- Não substituir completamente o cursor nativo.
- Não dificultar a identificação de links e botões.
- Não utilizar efeitos que atrasem a interação.
- Não implementar rastreamento pesado.
- Desativar efeitos decorativos em dispositivos sem ponteiro adequado.

O cursor personalizado não é um requisito obrigatório.

A navegação deverá funcionar perfeitamente com o cursor convencional.

---

## 10. Rolagem e navegação

A página deverá priorizar a rolagem nativa do navegador.

A navegação por âncoras deverá conduzir o visitante às seções correspondentes.

### Comportamentos

- Rolagem suave quando apropriado.
- Cabeçalho com comportamento consistente.
- Indicação da seção atual, quando pertinente.
- Links de navegação funcionais.
- Respeito à posição de elementos fixos.
- Navegação compatível com teclado.

### Lenis

O Lenis poderá ser utilizado para proporcionar uma experiência de rolagem mais refinada.

Sua adoção deverá ser avaliada tecnicamente.

Não utilizar Lenis apenas por tendência estética.

Caso seja utilizado:

- Integrar corretamente com GSAP e ScrollTrigger.
- Preservar a acessibilidade.
- Evitar conflitos com a rolagem nativa.
- Garantir compatibilidade com dispositivos móveis.
- Não comprometer navegação por teclado ou leitores de tela.

Se a rolagem nativa oferecer a melhor experiência, ela deverá ser mantida.

---

## 11. Experiência mobile

A experiência mobile deverá ser tratada como parte fundamental do projeto, e não como adaptação posterior.

O site deverá manter sua identidade visual e qualidade de navegação em telas menores.

### Diretrizes

- Priorizar conteúdo e legibilidade.
- Adaptar a composição tridimensional.
- Reduzir a quantidade de efeitos simultâneos.
- Evitar animações pesadas.
- Utilizar movimentos mais discretos.
- Garantir botões com áreas de toque adequadas.
- Evitar elementos que dependam exclusivamente de hover.
- Manter transições suaves.
- Evitar deslocamentos inesperados de layout.

### Comportamento do 3D

O elemento tridimensional deverá possuir níveis de qualidade adaptáveis.

Dispositivos com maior capacidade poderão apresentar a experiência completa.

Dispositivos intermediários deverão receber uma versão simplificada.

Dispositivos sem suporte adequado deverão receber uma representação estática ou alternativa.

Não remover a identidade visual do Hero em dispositivos móveis.

---

## 12. Desempenho das animações

A experiência deverá manter boa fluidez durante toda a navegação.

### Regras técnicas

- Priorizar animações de transform e opacity.
- Evitar animações frequentes de propriedades que provoquem recálculos de layout.
- Evitar excesso de elementos simultaneamente animados.
- Utilizar lazy loading quando apropriado.
- Carregar recursos 3D sob demanda.
- Reduzir a resolução de renderização em dispositivos limitados.
- Pausar ou reduzir animações quando a aba estiver inativa.
- Evitar vazamentos de memória.
- Encerrar corretamente animações e recursos ao desmontar componentes.

### Renderização 3D

A implementação deverá considerar:

- Controle de pixel ratio.
- Otimização de geometrias.
- Compressão de modelos.
- Otimização de materiais e texturas.
- Limitação de luzes e sombras.
- Gerenciamento de recursos WebGL.
- Liberação de geometrias, materiais e texturas quando não forem mais utilizados.

Não utilizar qualidade gráfica máxima como configuração padrão para todos os dispositivos.

---

## 13. Acessibilidade e movimento reduzido

A experiência deverá respeitar as preferências de acessibilidade do visitante.

### prefers-reduced-motion

Quando o dispositivo indicar preferência por movimento reduzido:

- Desativar movimentos decorativos contínuos.
- Reduzir transições.
- Evitar animações baseadas em rolagem.
- Desativar efeitos de paralaxe.
- Evitar movimentos tridimensionais constantes.
- Manter todo o conteúdo disponível.

### Outros requisitos

- Garantir contraste adequado.
- Não comunicar informações apenas por animação.
- Permitir navegação por teclado.
- Manter estados de foco visíveis.
- Evitar elementos piscando.
- Não utilizar movimento como única forma de indicar uma interação.

A acessibilidade deverá ser considerada desde o desenvolvimento dos componentes.

---

## 14. Organização técnica

As animações deverão ser organizadas em componentes e composables específicos.

A estrutura poderá seguir:

```text
app/
├── components/
│   ├── visual/
│   │   ├── HeroScene.vue
│   │   ├── BackgroundEffects.vue
│   │   ├── ScrollIndicator.vue
│   │   └── SectionTransition.vue
│   │
│   └── three/
│       ├── EmeraldScene.vue
│       ├── EmeraldObject.vue
│       └── SceneFallback.vue
│
├── composables/
│   ├── useMotionPreference.ts
│   ├── useScrollAnimations.ts
│   └── useDeviceCapability.ts
│
└── plugins/
    └── animations.client.ts
```

A estrutura é uma referência, podendo ser adaptada conforme a arquitetura final.

### Responsabilidades

- Componentes visuais: apresentação dos efeitos e elementos gráficos.
- Componentes Three.js: renderização e controle da experiência tridimensional.
- Composables: lógica reutilizável de animação e preferências.
- Plugins: inicialização de bibliotecas quando necessário.

### Regras

- Não concentrar toda a lógica de animação em um único componente.
- Evitar dependências desnecessárias entre componentes.
- Não acessar APIs do navegador durante a renderização no servidor.
- Utilizar carregamento client-side para recursos dependentes de WebGL.
- Garantir limpeza de eventos, animações e recursos.

---

## 15. Bibliotecas e tecnologias

As tecnologias previstas são:

| Tecnologia | Finalidade |
|---|---|
| Three.js | Renderização tridimensional |
| TresJS | Integração do Three.js com Vue |
| GSAP | Animações avançadas |
| ScrollTrigger | Animações vinculadas à rolagem |
| Lenis | Rolagem refinada, se justificada |
| CSS | Transições e microinterações simples |

### Regras de adoção

Não utilizar todas as bibliotecas obrigatoriamente.

A implementação deverá escolher a solução mais simples que atenda à necessidade.

Evitar duplicação de funcionalidades entre bibliotecas.

Não adicionar novas dependências sem justificativa técnica.

---

## 16. O que não implementar

A experiência não deverá incluir:

- Animações que bloqueiem a navegação.
- Introduções longas obrigatórias.
- Rolagem forçada entre seções.
- Efeitos que impeçam o uso do navegador.
- Excesso de partículas.
- Modelos 3D desnecessariamente pesados.
- Vídeos de fundo pesados sem justificativa.
- Cursor personalizado obrigatório.
- Efeitos de paralaxe em todos os elementos.
- Animações contínuas sem propósito.
- Interações que funcionem apenas com mouse.
- Recursos que prejudiquem dispositivos móveis.

O site deverá continuar funcional mesmo quando os efeitos visuais estiverem desativados.

---

## 17. Critérios de qualidade

A experiência será considerada adequada quando:

1. O Hero apresentar uma identidade visual marcante.
2. O elemento 3D estiver integrado à identidade da Emerald Group.
3. As animações forem fluidas e discretas.
4. A navegação entre seções for natural.
5. As empresas possuírem apresentações visuais coerentes.
6. Os elementos interativos apresentarem feedback.
7. O site funcionar adequadamente em dispositivos móveis.
8. A experiência respeitar preferências de movimento reduzido.
9. A ausência de WebGL não comprometer o conteúdo.
10. O desempenho permanecer adequado durante a navegação.
11. Não existirem animações que bloqueiem o acesso às informações.
12. A identidade visual permanecer consistente em todas as seções.

---

## 18. Diretriz final

A experiência da Emerald Group deverá combinar tecnologia, movimento e profundidade para construir uma presença institucional diferenciada.

O objetivo não é criar uma página cheia de efeitos, mas uma experiência digital em que cada elemento visual contribua para transmitir a identidade do grupo.

**Princípio central:**

A tecnologia deve ser percebida na experiência, não apenas demonstrada pelos efeitos visuais.