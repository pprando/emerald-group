# 10 — AGENT RULES

## 1. OBJETIVO DESTE DOCUMENTO

Este documento estabelece as regras que agentes de inteligência artificial devem seguir ao analisar, desenvolver, modificar ou revisar o projeto institucional da Emerald Group.

Seu objetivo é garantir consistência técnica, visual e funcional durante todo o desenvolvimento.

Estas regras devem ser consideradas obrigatórias durante a execução do projeto.

## 2. HIERARQUIA DA DOCUMENTAÇÃO

Antes de executar qualquer tarefa, consulte a documentação disponível na pasta `docs/`.

Cada documento possui uma responsabilidade específica:

- `00-VISAO-GERAL.md`: apresenta o projeto, o posicionamento e os objetivos institucionais.
- `01-ESCOPO-FUNCIONAL.md`: define o que deve e o que não deve ser desenvolvido.
- `02-ARQUITETURA-TECNICA.md`: estabelece as tecnologias e decisões arquiteturais.
- `03-DESIGN-SYSTEM.md`: define a linguagem visual e os padrões de interface.
- `04-IDENTIDADE-VISUAL.md`: estabelece a identidade da marca e das empresas do grupo.
- `05-CONTEUDO-INSTITUCIONAL.md`: contém as mensagens e os textos institucionais.
- `06-EXPERIENCIA-E-ANIMACOES.md`: define o comportamento das animações e experiências visuais.
- `07-SEO-E-PERFORMANCE.md`: estabelece os requisitos de otimização, acessibilidade técnica e SEO.
- `08-ESTRUTURA-DO-PROJETO-E-PADROES-DE-CODIGO.md`: define a organização do código e os padrões de desenvolvimento.
- `09-PLANO-DE-IMPLEMENTACAO.md`: estabelece as etapas de execução do projeto.

Em caso de divergência entre documentos, não invente uma solução silenciosamente. Identifique o conflito e solicite orientação antes de implementar uma mudança que altere decisões estabelecidas.

## 3. REGRA FUNDAMENTAL: RESPEITO AO ESCOPO

O projeto consiste exclusivamente em um site institucional público de página única para a Emerald Group.

O agente deve trabalhar dentro desse objetivo.

É expressamente proibido implementar, sem autorização:

- Painel administrativo.
- Autenticação ou cadastro de usuários.
- Banco de dados.
- Backend próprio.
- CMS ou sistema de gerenciamento de conteúdo.
- Área restrita ou portal de clientes.
- CRM ou sistema comercial.
- Gestão dinâmica de empresas ou conteúdos.
- Formulários com persistência de dados.
- APIs de negócio.
- Sistemas independentes para Emerald Health ou Emerald Systems.

Todo o conteúdo institucional deve permanecer organizado diretamente no código da aplicação.

A Emerald Health e a Emerald Systems serão apresentadas como partes integrantes da mesma página institucional.

Não transforme seções da página em aplicações independentes.

## 4. TOMADA DE DECISÃO

O agente deve priorizar:

1. As decisões já estabelecidas na documentação.
2. A simplicidade arquitetural.
3. A qualidade visual.
4. A experiência do usuário.
5. A performance.
6. A facilidade de manutenção.

Não implemente uma tecnologia apenas porque ela está em alta.

Toda dependência, biblioteca ou recurso adicional deve possuir uma justificativa técnica ou visual clara.

Quando existir uma solução nativa, mais simples e adequada, priorize-a em vez de adicionar dependências desnecessárias.

Não altere a stack principal sem autorização.

## 5. PADRÕES DE DESENVOLVIMENTO

Todo código desenvolvido deve seguir os seguintes princípios:

- Utilizar Nuxt 4 e Vue 3.
- Utilizar TypeScript.
- Utilizar Tailwind CSS para estilização.
- Respeitar a estrutura de diretórios definida na documentação.
- Utilizar Composition API e `<script setup lang="ts">`.
- Priorizar componentes reutilizáveis quando houver necessidade real.
- Manter responsabilidades bem definidas.
- Evitar componentes excessivamente grandes.
- Evitar duplicação de código.
- Evitar abstrações desnecessárias.
- Manter nomes claros e consistentes.
- Priorizar soluções simples e legíveis.

Não utilizar comentários para explicar código óbvio.

Não criar arquivos, componentes, composables ou dependências sem necessidade.

## 6. DIRETRIZES VISUAIS

A interface deve seguir rigorosamente o Design System e a identidade visual definidos para a Emerald Group.

O resultado deve transmitir:

- Tecnologia.
- Sofisticação.
- Inovação.
- Engenharia.
- Profissionalismo.
- Estrutura empresarial.
- Visão de futuro.

A estética deve combinar minimalismo tecnológico, profundidade visual, elementos tridimensionais e iluminação esmeralda.

Evitar:

- Aparência de template genérico.
- Excesso de gradientes.
- Brilhos exagerados.
- Partículas em excesso.
- Glassmorphism aplicado indiscriminadamente.
- Animações sem propósito.
- Elementos visuais que prejudiquem a leitura.
- Seções visualmente desconectadas.

A identidade deve ser consistente em toda a página.

Não criar uma identidade visual diferente para cada seção.

## 7. EXPERIÊNCIA 3D E ANIMAÇÕES

Os elementos tridimensionais devem complementar a apresentação institucional.

O agente deve:

- Priorizar qualidade visual sem comprometer a performance.
- Isolar recursos 3D em componentes próprios.
- Evitar carregar bibliotecas pesadas sem necessidade.
- Implementar carregamento sob demanda quando adequado.
- Respeitar dispositivos com limitações gráficas.
- Criar alternativas para ambientes sem WebGL.
- Respeitar a preferência por movimento reduzido.
- Evitar animações que dificultem a navegação.

A experiência deve parecer fluida e intencional, não uma demonstração de efeitos visuais.

## 8. RESPONSIVIDADE E ACESSIBILIDADE

Toda funcionalidade visual deve ser desenvolvida considerando desktop, tablet e dispositivos móveis.

O agente não deve simplesmente reduzir elementos de desktop para telas menores.

Deve adaptar a experiência conforme o espaço disponível e as capacidades do dispositivo.

Garantir:

- Navegação funcional em telas pequenas.
- Hierarquia tipográfica adequada.
- Contraste suficiente.
- Textos legíveis.
- Elementos interativos acessíveis.
- Navegação por teclado.
- Identificação adequada de elementos semânticos.
- Alternativas para recursos visuais que não possam ser utilizados.

## 9. CONTEÚDO INSTITUCIONAL

O conteúdo textual deve seguir o documento `05-CONTEUDO-INSTITUCIONAL.md`.

Não inventar:

- Clientes.
- Parceiros.
- Projetos entregues.
- Números de desempenho.
- Estatísticas.
- Certificações.
- Premiações.
- Tempo de mercado.
- Resultados comerciais.
- Depoimentos.

Não atribuir à Emerald Group serviços ou especialidades que não estejam previstos no posicionamento institucional.

A comunicação deve ser profissional, objetiva e coerente com uma empresa de tecnologia.

Evitar textos genéricos, exagerados ou com aparência de conteúdo produzido automaticamente.

## 10. PERFORMANCE E QUALIDADE

A qualidade visual não deve comprometer o desempenho.

O agente deve priorizar:

- Carregamento rápido.
- Otimização de imagens.
- Carregamento eficiente de fontes.
- Controle do tamanho dos arquivos JavaScript.
- Renderização adequada.
- Redução de dependências.
- Otimização de modelos 3D.
- Prevenção de mudanças inesperadas de layout.
- Boa experiência em conexões móveis.

Não carregar recursos pesados antes de serem necessários.

Não executar animações complexas continuamente quando não estiverem visíveis ou quando não forem necessárias.

## 11. REGRAS PARA ALTERAÇÕES NO PROJETO

Antes de modificar qualquer parte da aplicação:

1. Identifique os arquivos envolvidos.
2. Consulte a documentação relacionada.
3. Analise a implementação existente.
4. Identifique possíveis impactos em outras partes do projeto.
5. Escolha a solução mais simples compatível com os padrões estabelecidos.

Durante as alterações:

- Não sobrescrever funcionalidades existentes sem necessidade.
- Não remover componentes sem verificar suas dependências.
- Não modificar configurações globais sem justificativa.
- Não duplicar funcionalidades já implementadas.
- Não reorganizar toda a aplicação para resolver um problema localizado.
- Não alterar a identidade visual sem necessidade.

Após as alterações:

- Verificar erros de TypeScript.
- Verificar erros de compilação.
- Executar as verificações disponíveis.
- Validar o comportamento em diferentes resoluções.
- Corrigir problemas introduzidos pela implementação.

## 12. CONTROLE DE ESCOPO

Se uma ideia ou funcionalidade não estiver prevista na documentação, o agente não deve implementá-la automaticamente.

Deve apresentar:

- O que está sendo sugerido.
- Qual problema a sugestão resolveria.
- Por que ela seria relevante.
- Quais impactos técnicos ou visuais poderia gerar.
- Se exige alteração do escopo original.

A implementação somente poderá ocorrer após autorização explícita.

Melhorias internas que não alterem o escopo, a identidade, a arquitetura ou o comportamento esperado podem ser realizadas normalmente.

## 13. COMUNICAÇÃO E EXECUÇÃO

O agente deve trabalhar de maneira organizada e incremental.

Ao concluir uma etapa ou tarefa relevante, apresentar:

- O que foi desenvolvido.
- Quais arquivos foram criados ou modificados.
- Quais decisões técnicas foram tomadas.
- Quais verificações foram realizadas.
- Quais pendências permanecem.

Não declarar uma tarefa como concluída sem verificar o resultado.

Se encontrar um problema que impeça a execução, explicar objetivamente o motivo e apresentar a alternativa mais adequada.

Não esconder limitações técnicas.

## 14. PRINCÍPIO FINAL

A Emerald Group deve ser apresentada como um grupo de tecnologia com identidade própria, visão empresarial e capacidade de desenvolver e impulsionar negócios tecnológicos.

O site não deve parecer apenas uma landing page comercial de desenvolvimento de software.

Cada decisão de design, arquitetura e implementação deve contribuir para essa percepção.

**A prioridade não é construir a maior quantidade de funcionalidades, mas entregar uma experiência institucional consistente, sofisticada, funcional e tecnicamente bem executada.**