# AGENTS.md — INSTRUÇÕES PARA AGENTES DE IA

## 1. CONTEXTO DO PROJETO

Você está trabalhando no projeto institucional da **Emerald Group**, um grupo de tecnologia dedicado ao desenvolvimento de soluções digitais e à construção de negócios tecnológicos.

O objetivo deste repositório é desenvolver um site institucional público, moderno, sofisticado e tecnologicamente avançado.

A aplicação deve apresentar:

- Emerald Group — TECHNOLOGY GROUP.
- Emerald Health — HEALTH TECHNOLOGY.
- Emerald Systems — SOFTWARE ENGINEERING.

O projeto deve transmitir profissionalismo, capacidade de engenharia, inovação e visão empresarial.

Antes de qualquer implementação, compreenda o posicionamento institucional da marca.

## 2. DOCUMENTAÇÃO OBRIGATÓRIA

A documentação oficial está localizada na pasta `docs/`.

Antes de iniciar qualquer tarefa, consulte:

1. `README.md` — visão de entrada e orientação geral.
2. `docs/00-VISAO-GERAL.md` — contexto institucional.
3. `docs/01-ESCOPO-FUNCIONAL.md` — limites e funcionalidades.
4. `docs/02-ARQUITETURA-TECNICA.md` — decisões técnicas.
5. `docs/03-DESIGN-SYSTEM.md` — padrões visuais.
6. `docs/04-IDENTIDADE-VISUAL.md` — identidade das marcas.
7. `docs/05-CONTEUDO-INSTITUCIONAL.md` — conteúdo oficial.
8. `docs/06-EXPERIENCIA-E-ANIMACOES.md` — experiência e animações.
9. `docs/07-SEO-E-PERFORMANCE.md` — otimização e SEO.
10. `docs/08-ESTRUTURA-DO-PROJETO-E-PADROES-DE-CODIGO.md` — organização do código.
11. `docs/09-PLANO-DE-IMPLEMENTACAO.md` — sequência de desenvolvimento.
12. `docs/10-AGENT-RULES.md` — regras operacionais completas.

Não considere este arquivo substituto da documentação. Ele funciona como orientação inicial e estabelece regras de execução.

## 3. ESCOPO DO PROJETO

Este projeto é exclusivamente um site institucional público de página única (*single-page website*) para a Emerald Group.

Não existe painel administrativo, autenticação, banco de dados, CMS ou sistema de gestão neste escopo.

Todo o conteúdo institucional será mantido diretamente no código da aplicação.

A Emerald Health e a Emerald Systems serão apresentadas dentro da própria página institucional.

É proibido implementar funcionalidades administrativas ou sistemas independentes sem autorização explícita.

### Não implementar sem autorização:

- Backend próprio.
- Banco de dados.
- Cloudflare D1 ou R2.
- APIs de negócio.
- Autenticação.
- Cadastro de usuários.
- Painel administrativo.
- CMS.
- CRM.
- Portal de clientes.
- Formulários com persistência.
- Sistemas financeiros.
- Aplicações independentes para as empresas do grupo.
- Funcionalidades que não estejam previstas no escopo.

Se uma funcionalidade parecer interessante, mas não estiver documentada, apresente a proposta antes de implementá-la.

## 4. STACK TECNOLÓGICA

Respeite as tecnologias estabelecidas:

- Nuxt 4.
- Vue 3.
- TypeScript.
- Tailwind CSS.
- Nuxt UI, quando necessário.
- TresJS / Three.js para recursos 3D.
- GSAP para animações.
- ScrollTrigger quando necessário.
- pnpm para gerenciamento de dependências.
- Cloudflare para publicação.

Não substitua tecnologias ou adicione bibliotecas sem justificativa.

Antes de instalar uma dependência, verifique se a funcionalidade pode ser resolvida com os recursos já disponíveis.

## 5. DIREÇÃO VISUAL

A identidade visual deve seguir rigorosamente os documentos:

- `docs/03-DESIGN-SYSTEM.md`
- `docs/04-IDENTIDADE-VISUAL.md`
- `docs/06-EXPERIENCIA-E-ANIMACOES.md`

### Conceito visual

Futurismo minimalista, tecnologia, sofisticação e profundidade visual.

### Características

- Interface predominantemente escura.
- Paleta baseada em tons de verde esmeralda.
- Elementos tridimensionais.
- Geometrias abstratas.
- Materiais translúcidos.
- Iluminação discreta.
- Tipografia moderna.
- Microinterações.
- Animações fluidas.
- Composição visual consistente.

### Evitar

- Aparência de template genérico.
- Design excessivamente comercial.
- Excesso de gradientes e brilhos.
- Animações desnecessárias.
- Elementos visuais sem função.
- Componentes genéricos sem identidade.
- Poluição visual.
- Inconsistência entre seções.

O resultado deve parecer uma experiência institucional desenvolvida especialmente para um grupo de tecnologia.

## 6. ARQUITETURA E ORGANIZAÇÃO

Respeite a estrutura de diretórios definida em:

`docs/08-ESTRUTURA-DO-PROJETO-E-PADROES-DE-CODIGO.md`

Regras gerais:

- Utilizar a estrutura `app/` do Nuxt 4.
- Manter componentes organizados por responsabilidade.
- Utilizar Composition API.
- Priorizar `<script setup lang="ts">`.
- Manter tipagem adequada.
- Evitar duplicação.
- Evitar componentes excessivamente grandes.
- Não concentrar toda a aplicação em um único arquivo.
- Não criar abstrações sem necessidade.
- Não misturar lógica de animação, interface e recursos 3D sem uma separação adequada.

A página principal deve permanecer em `app/pages/index.vue`.

Não criar páginas independentes sem autorização.

## 7. REGRAS DE IMPLEMENTAÇÃO

Antes de modificar o projeto:

1. Analise a estrutura existente.
2. Identifique os componentes relacionados à tarefa.
3. Consulte a documentação correspondente.
4. Verifique dependências e possíveis impactos.
5. Planeje a alteração antes de executá-la.

Durante o desenvolvimento:

- Preserve funcionalidades já implementadas.
- Reutilize componentes quando fizer sentido.
- Mantenha consistência visual.
- Priorize soluções simples e sustentáveis.
- Não altere configurações globais sem necessidade.
- Não remova arquivos sem verificar sua utilização.
- Não crie funcionalidades fora do escopo.
- Não introduza código desnecessário.

Não reescreva partes inteiras da aplicação quando uma alteração localizada for suficiente.

## 8. EXPERIÊNCIA 3D E PERFORMANCE

Os recursos tridimensionais são importantes para a identidade do projeto, mas não devem comprometer a experiência de navegação.

Sempre:

- Isole os recursos 3D em componentes próprios.
- Considere carregamento sob demanda.
- Otimize modelos e texturas.
- Evite processamento desnecessário.
- Considere dispositivos móveis.
- Implemente alternativas para ambientes sem WebGL.
- Respeite `prefers-reduced-motion`.
- Evite animações pesadas e contínuas sem necessidade.

Priorize a experiência visual sem sacrificar velocidade, acessibilidade ou estabilidade.

## 9. RESPONSIVIDADE

Toda implementação deve considerar:

- Desktop.
- Tablet.
- Smartphones.

Não adapte simplesmente o layout desktop reduzindo suas dimensões.

Reorganize elementos, espaçamentos, tipografia e animações de acordo com cada resolução.

A navegação deve continuar intuitiva e funcional em dispositivos móveis.

## 10. CONTEÚDO E IDENTIDADE INSTITUCIONAL

Utilize como referência obrigatória:

`docs/05-CONTEUDO-INSTITUCIONAL.md`

Não invente informações institucionais.

É proibido criar números, estatísticas, clientes, parceiros, projetos, certificações, resultados ou depoimentos que não tenham sido fornecidos ou aprovados.

Não apresente a Emerald Group como uma agência convencional de criação de sites.

Preserve o posicionamento como grupo de tecnologia e desenvolvimento de negócios tecnológicos.

## 11. VALIDAÇÃO OBRIGATÓRIA

Após alterações relevantes, execute as verificações disponíveis no projeto.

Sempre que aplicável, verificar:

- Compilação.
- TypeScript.
- Erros de execução.
- Responsividade.
- Navegação.
- Animações.
- Carregamento de recursos.
- Performance.
- Acessibilidade.

Não declare uma tarefa concluída se houver erros conhecidos introduzidos pela implementação.

Se alguma verificação não puder ser executada, informe a limitação.

## 12. CONTROLE DE ALTERAÇÕES E ESCOPO

Não altere decisões importantes por conta própria.

Solicite autorização antes de:

- Modificar a stack tecnológica.
- Adicionar infraestrutura.
- Introduzir backend ou banco de dados.
- Criar novas funcionalidades.
- Alterar o posicionamento institucional.
- Modificar a identidade visual principal.
- Criar novas páginas.
- Alterar significativamente a arquitetura.
- Adicionar dependências que aumentem substancialmente a complexidade.

Melhorias internas de qualidade, organização e performance podem ser realizadas desde que preservem o escopo e as decisões estabelecidas.

## 13. PADRÃO DE ENTREGA

Ao concluir uma tarefa relevante, apresente um resumo contendo:

- O que foi desenvolvido.
- Arquivos criados.
- Arquivos modificados.
- Decisões técnicas relevantes.
- Verificações executadas.
- Pendências identificadas.

Se encontrar dúvidas ou conflitos na documentação, não invente uma decisão.

Apresente o problema e aguarde orientação quando a decisão puder alterar o projeto.

## 14. REGRA PRINCIPAL

A documentação do projeto deve orientar todas as decisões de desenvolvimento.

Não priorize conveniência momentânea em detrimento da arquitetura, da identidade ou do escopo estabelecido.

A Emerald Group deve possuir uma presença digital própria, sofisticada e consistente com seu posicionamento institucional.

**Construindo negócios. Desenvolvendo tecnologia.**