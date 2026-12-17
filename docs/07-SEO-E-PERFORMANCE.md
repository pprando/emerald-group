# 07 — SEO E PERFORMANCE

## 1. Objetivo

Este documento estabelece os requisitos de SEO, indexação, desempenho, otimização de recursos e compatibilidade do site institucional da Emerald Group.

O objetivo é garantir que o site:

- Seja encontrado pelos mecanismos de busca.
- Apresente corretamente as informações institucionais.
- Tenha carregamento rápido.
- Ofereça boa experiência em dispositivos móveis.
- Utilize recursos visuais de maneira eficiente.
- Mantenha bom desempenho mesmo com elementos tridimensionais.
- Esteja preparado para crescimento e evolução.

A qualidade visual não deverá comprometer a performance.

---

## 2. Estratégia de SEO

O SEO deverá ser desenvolvido considerando o posicionamento institucional da Emerald Group como um grupo de tecnologia.

A comunicação não deverá posicionar a empresa como uma agência de criação de sites.

### 2.1. Palavras-chave principais

Utilizar naturalmente termos relacionados a:

- Emerald Group.
- Grupo de tecnologia.
- Technology Group.
- Desenvolvimento de negócios tecnológicos.
- Engenharia de software.
- Desenvolvimento de sistemas.
- Tecnologia empresarial.
- Soluções digitais.
- Tecnologia para saúde.

### 2.2. Palavras-chave das empresas

**Emerald Health:**

- Tecnologia para saúde.
- Sistemas para saúde.
- Prontuário eletrônico.
- Gestão em saúde.
- Inteligência em saúde.
- Plataformas para instituições de saúde.

**Emerald Systems:**

- Engenharia de software.
- Desenvolvimento de sistemas empresariais.
- Sistemas personalizados.
- Plataformas digitais.
- Arquitetura de software.
- Automação de processos.

### 2.3. Diretrizes

- Utilizar palavras-chave naturalmente.
- Não repetir termos artificialmente.
- Priorizar conteúdo institucional de qualidade.
- Não criar páginas artificiais apenas para aumentar indexação.
- Não utilizar técnicas de SEO que prejudiquem a experiência do visitante.

---

## 3. Metadados

O site deverá possuir metadados institucionais completos.

### Title

Título recomendado:

Emerald Group | Technology Group

### Meta description

Descrição recomendada:

A Emerald Group é um grupo de tecnologia dedicado ao desenvolvimento de soluções digitais e à construção de negócios tecnológicos.

### Outros metadados

Implementar:

- Meta description.
- Meta robots.
- Canonical URL.
- Charset UTF-8.
- Viewport.
- Idioma da página definido como pt-BR.
- Favicon.
- Theme color.

As informações deverão ser configuradas adequadamente no Nuxt.

### Open Graph

Configurar metadados para compartilhamento em redes sociais e aplicativos de mensagens.

Campos previstos:

- og:title
- og:description
- og:type
- og:url
- og:image
- og:site_name
- og:locale

A imagem de compartilhamento deverá utilizar uma composição institucional da Emerald Group.

Formato recomendado: 1200 × 630 pixels.

### Twitter Cards

Configurar:

- twitter:card
- twitter:title
- twitter:description
- twitter:image

Utilizar o formato `summary_large_image` quando houver uma imagem institucional adequada.

---

## 4. SEO técnico

### 4.1. Estrutura semântica

A página deverá utilizar HTML semântico.

Elementos recomendados:

- header
- nav
- main
- section
- article, quando adequado
- footer

### 4.2. Hierarquia de títulos

A página deverá possuir uma estrutura organizada de títulos.

Regras:

- Um único H1 principal.
- H2 para as seções principais.
- H3 para subdivisões.
- Não utilizar títulos apenas para obter efeitos visuais.
- Não pular níveis sem necessidade.

### 4.3. Imagens

Todas as imagens relevantes deverão possuir textos alternativos adequados.

Regras:

- Utilizar descrições objetivas.
- Evitar textos alternativos genéricos.
- Utilizar `alt=""` para imagens puramente decorativas.
- Não inserir palavras-chave artificialmente nos atributos alt.

### 4.4. Links

- Utilizar textos descritivos.
- Garantir que links internos funcionem.
- Evitar links sem destino.
- Utilizar atributos adequados em links externos quando necessário.
- Manter a navegação por âncoras funcional.

---

## 5. Dados estruturados

Implementar dados estruturados utilizando JSON-LD quando apropriado.

### Tipo principal

Utilizar `Organization` para representar institucionalmente a Emerald Group.

Informações possíveis:

- name
- legalName, somente quando confirmado
- url
- logo
- description
- email, somente quando confirmado
- sameAs, somente para perfis oficiais

### Empresas integrantes

Emerald Health e Emerald Systems poderão receber representações próprias por meio de dados estruturados, desde que as informações estejam corretamente definidas.

Não inventar:

- Endereços.
- Telefones.
- Perfis sociais.
- Informações jurídicas.
- Datas de fundação.
- Dados comerciais.

### Regras

- Utilizar apenas informações verdadeiras.
- Não criar avaliações fictícias.
- Não adicionar dados estruturados sem correspondência com o conteúdo visível.
- Validar a implementação com ferramentas apropriadas.

---

## 6. Indexação

O site deverá estar preparado para indexação pelos mecanismos de busca.

### Arquivos previstos

- `/robots.txt`
- `/sitemap.xml`
- `/favicon.ico`
- `/favicon.svg`, quando disponível.

### Sitemap

Como o projeto possui uma única página institucional, o sitemap deverá refletir essa estrutura.

Não criar URLs artificiais para cada seção.

### Robots

O arquivo deverá permitir o rastreamento dos recursos públicos necessários à renderização e indexação do site.

Não bloquear CSS, JavaScript ou recursos essenciais.

### Canonical

Definir uma URL canônica oficial após a escolha do domínio definitivo.

Evitar duplicidade de indexação entre variações de domínio e protocolo.

---

## 7. Estratégia de renderização

O site deverá utilizar recursos de renderização do Nuxt que favoreçam indexação e carregamento.

### Diretrizes

- Priorizar SSR ou pré-renderização da página institucional.
- Garantir que os textos principais estejam disponíveis no HTML inicial.
- Não depender exclusivamente de JavaScript para exibir o conteúdo.
- Isolar recursos tridimensionais no ambiente client-side.
- Evitar atrasos na apresentação dos textos principais.

### Recursos 3D

O Three.js e o TresJS deverão ser carregados separadamente da renderização principal sempre que possível.

A ausência de WebGL não poderá impedir a apresentação do conteúdo institucional.

---

## 8. Core Web Vitals

O projeto deverá buscar bons resultados nos indicadores de experiência do Google.

### LCP — Largest Contentful Paint

Meta: até 2,5 segundos.

Diretrizes:

- Priorizar o carregamento do conteúdo principal.
- Otimizar imagens.
- Evitar elementos pesados no Hero.
- Não atrasar a apresentação do título principal.
- Identificar corretamente o recurso responsável pelo LCP.

### INP — Interaction to Next Paint

Meta: até 200 milissegundos.

Diretrizes:

- Evitar bloqueio da thread principal.
- Reduzir JavaScript desnecessário.
- Otimizar eventos e interações.
- Evitar processamento pesado durante a navegação.
- Isolar tarefas complexas quando necessário.

### CLS — Cumulative Layout Shift

Meta: até 0,1.

Diretrizes:

- Definir dimensões de imagens.
- Reservar espaço para elementos visuais.
- Evitar inserções inesperadas de conteúdo.
- Evitar mudanças bruscas de layout durante o carregamento.
- Garantir estabilidade do Hero.

As metas deverão ser avaliadas com dados de laboratório e, quando disponíveis, dados reais de usuários.

---

## 9. Otimização de imagens

As imagens deverão ser otimizadas antes de serem disponibilizadas no site.

### Formatos recomendados

- AVIF.
- WebP.
- SVG para elementos vetoriais.
- PNG quando transparência ou compatibilidade justificar.

### Diretrizes

- Utilizar imagens nas dimensões necessárias.
- Evitar imagens maiores do que a área de exibição exige.
- Implementar carregamento responsivo.
- Utilizar lazy loading em imagens fora da área inicial.
- Priorizar o carregamento de imagens essenciais.
- Definir largura e altura para evitar deslocamentos de layout.

### Imagens do Hero

Os recursos visuais da primeira dobra deverão ser tratados como prioridade.

Não utilizar lazy loading em imagens essenciais que sejam responsáveis pelo LCP.

---

## 10. Otimização de recursos 3D

A experiência tridimensional deverá possuir atenção especial à performance.

### Modelos

- Preferir modelos leves.
- Utilizar geometrias otimizadas.
- Reduzir polígonos desnecessários.
- Comprimir modelos quando apropriado.
- Evitar texturas excessivamente grandes.

### Formatos

Considerar:

- GLB.
- glTF.
- Texturas comprimidas, quando justificadas.

### Renderização

- Controlar a resolução de renderização.
- Limitar o pixel ratio.
- Reduzir sombras e iluminação complexa.
- Evitar renderização contínua sem necessidade.
- Pausar renderização quando a cena não estiver visível.
- Liberar recursos quando não forem mais necessários.

### Carregamento

Os recursos 3D deverão ser carregados de maneira independente do conteúdo institucional.

O visitante deverá conseguir visualizar e navegar pelo site antes da conclusão do carregamento da cena tridimensional.

---

## 11. JavaScript e dependências

O projeto deverá evitar excesso de dependências e código desnecessário.

### Diretrizes

- Utilizar carregamento sob demanda quando apropriado.
- Separar recursos 3D do código principal.
- Evitar bibliotecas duplicadas.
- Remover dependências não utilizadas.
- Evitar componentes excessivamente complexos.
- Não carregar bibliotecas pesadas apenas para efeitos simples.

O bundle principal deverá permanecer enxuto.

A IA deverá justificar tecnicamente a inclusão de novas dependências.

---

## 12. Fontes

As fontes deverão ser carregadas de maneira otimizada.

### Diretrizes

- Utilizar preferencialmente WOFF2.
- Evitar múltiplas variações desnecessárias.
- Utilizar somente os pesos necessários.
- Definir `font-display: swap`.
- Considerar hospedagem local das fontes.
- Precarregar apenas fontes realmente críticas.

A tipografia deverá manter a identidade definida no Design System.

---

## 13. Responsividade e compatibilidade

O site deverá funcionar corretamente em diferentes tamanhos de tela.

### Dispositivos

- Smartphones.
- Tablets.
- Notebooks.
- Desktops.
- Monitores de alta resolução.

### Navegadores

Priorizar compatibilidade com versões atuais de:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

### Diretrizes

- Não depender de recursos exclusivos de um navegador.
- Testar comportamento em telas menores.
- Garantir navegação por toque.
- Validar fontes, imagens e animações.
- Testar a experiência com e sem WebGL.

---

## 14. Segurança e boas práticas

Mesmo sendo um site institucional estático ou pré-renderizado, deverão ser adotadas boas práticas de segurança.

### Requisitos

- Utilizar HTTPS.
- Evitar exposição de informações internas.
- Não inserir tokens ou credenciais no código público.
- Manter dependências atualizadas.
- Evitar scripts externos desnecessários.
- Configurar cabeçalhos de segurança quando suportados pela hospedagem.
- Não utilizar recursos de terceiros sem necessidade.

Não implementar backend ou banco de dados apenas para atender requisitos de SEO ou performance.

---

## 15. Ferramentas de validação

Durante o desenvolvimento, utilizar ferramentas de análise para verificar a qualidade da implementação.

### Ferramentas recomendadas

- Google Lighthouse.
- PageSpeed Insights.
- Google Search Console.
- Rich Results Test.
- Schema Markup Validator.
- Chrome DevTools.

### Verificações

- SEO técnico.
- Performance.
- Acessibilidade.
- Boas práticas.
- Core Web Vitals.
- Metadados.
- Indexação.
- Dados estruturados.
- Carregamento de imagens.
- Peso dos arquivos JavaScript.

Não considerar uma pontuação isolada como garantia de qualidade.

A experiência real deverá ser avaliada em dispositivos e condições de rede diferentes.

---

## 16. Metas de qualidade

O projeto deverá buscar os seguintes resultados:

| Indicador | Meta |
|---|---|
| LCP | Até 2,5 s |
| INP | Até 200 ms |
| CLS | Até 0,1 |
| Lighthouse Performance | 90 ou superior |
| Lighthouse SEO | 95 ou superior |
| Lighthouse Accessibility | 90 ou superior |
| Lighthouse Best Practices | 95 ou superior |

As pontuações do Lighthouse são metas de referência, não garantias absolutas.

As avaliações deverão ser realizadas em condições controladas e repetidas para identificar problemas reais.

---

## 17. Restrições

Não implementar:

- Páginas adicionais artificiais para SEO.
- Conteúdo repetitivo para manipular mecanismos de busca.
- Scripts de terceiros sem justificativa.
- Imagens desnecessariamente pesadas.
- Animações que prejudiquem o carregamento.
- Recursos 3D obrigatórios para visualizar conteúdo.
- Rastreamento invasivo de visitantes.
- Cookies não essenciais sem a devida necessidade e tratamento.
- Sistemas administrativos ou backend para gerenciar metadados.

---

## 18. Critérios de conclusão

O documento será considerado atendido quando:

1. Os metadados institucionais estiverem configurados.
2. O compartilhamento social apresentar título, descrição e imagem corretos.
3. A estrutura HTML estiver semanticamente organizada.
4. O site estiver preparado para indexação.
5. O sitemap e o robots estiverem configurados.
6. Os dados estruturados refletirem informações verdadeiras.
7. O conteúdo principal estiver disponível sem depender da cena 3D.
8. As imagens estiverem otimizadas.
9. O carregamento tridimensional estiver isolado e otimizado.
10. O site apresentar estabilidade visual.
11. Os indicadores de desempenho forem avaliados.
12. A compatibilidade mobile estiver validada.

---

## 19. Diretriz final

A Emerald Group deverá possuir uma presença digital que combine identidade visual sofisticada, boa visibilidade nos mecanismos de busca e desempenho técnico consistente.

A experiência tecnológica não poderá ser construída às custas da velocidade ou da acessibilidade.

**Princípio central:**

Um site institucional de alto nível precisa ser visualmente marcante, tecnicamente eficiente e facilmente encontrado.