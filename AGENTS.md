# Studio Thay Silva · Landing page

Este guia vale para todo o repositório. Trabalhe em português do Brasil. A LP deve ajudar compradores de empresas a conhecer os serviços e solicitar orçamento mesmo em um celular com rede lenta.

## Como trabalhar no VS Code

Abra a raiz do projeto. Consulte apenas os arquivos SKILL.md relevantes em .agents/skills/. Para uma tarefa manual, siga os links abaixo. No Codex, um exemplo de pedido é “Use $studio-thay-conversion e $studio-thay-qa para revisar o CTA da primeira dobra sem WebGL”.

| Decisão | Guia local |
| --- | --- |
| Identidade, fontes, quatro logos e tokens CSS | [Marca](.agents/skills/studio-thay-brand/SKILL.md) |
| Composição responsiva, luz e materiais | [Direção de arte](.agents/skills/studio-thay-art-direction/SKILL.md) |
| Proposta de valor e textos B2B | [Redação](.agents/skills/studio-thay-copywriting/SKILL.md) |
| HTML, Vite, TypeScript e SCSS | [Front-end](.agents/skills/studio-thay-frontend/SKILL.md) |
| Cena, modelos, carregamento e descarte | [Three.js](.agents/skills/studio-thay-threejs/SKILL.md) |
| Animação, câmera e rolagem | [Movimento](.agents/skills/studio-thay-motion/SKILL.md) |
| Orçamentos de recursos e medições | [Desempenho](.agents/skills/studio-thay-performance/SKILL.md) |
| Busca local e metadados | [SEO](.agents/skills/studio-thay-seo/SKILL.md) |
| CTA, WhatsApp e eventos | [Conversão](.agents/skills/studio-thay-conversion/SKILL.md) |
| Acessibilidade, regressões e testes | [Qualidade](.agents/skills/studio-thay-qa/SKILL.md) |

As cópias versionadas orientam o trabalho neste projeto. Atualize-as em conjunto com decisões de produto. Alterações nas skills pessoais não chegam automaticamente ao repositório. Preserve a [licença MIT](.agents/skills/studio-thay-threejs/references/LICENSE.md) das referências de [CloudAI-X](https://github.com/CloudAI-X/threejs-skills). Consulte apenas o módulo necessário e confira a versão instalada antes de aplicar exemplos.

## Prioridade na primeira tela

- Renderize no HTML inicial o título “Da planta à realidade.”, a oferta “Reformas industriais e comerciais, marmoraria e marcenaria sob medida.” e o link **Solicitar orçamento**. Deixe o link visível e acionável sem scroll, sem JS e antes do primeiro frame 3D.
- Use os [tokens da marca](.agents/skills/studio-thay-brand/assets/brand.css) e o [estilo do CTA](.agents/skills/studio-thay-conversion/assets/cta.css). Garanta altura mínima de 48 px, foco visível, texto marfim sobre cobre e acesso por teclado. Nunca deixe o canvas capturar o clique.
- Use um único número confirmado de WhatsApp no build. Enquanto ele estiver pendente, use uma âncora para contato real por e-mail em #orcamento. Não invente contatos. Repita a ação ao final. Registre cliques separadamente de pedidos confirmados, sem dados pessoais.
- Acessibilidade, orçamento e rapidez têm prioridade sobre efeitos. Evite tela de carregamento bloqueante.

## Experiência e conteúdo

Parta da marca em fundo marfim. Transforme os traços dos prédios na planta autoral da recepção de 44 m². Eleve a arquitetura, revele pedra e madeira e conduza a câmera até a marca na parede. Preserve a rolagem nativa e reversível. Ofereça “Pular apresentação” e um quadro estático para movimento reduzido, falha ou ausência de WebGL. Preserve a navegação e o orçamento em todos os estados.

Identifique a recepção como estudo conceitual. Apresente o refeitório industrial como um único projeto real. Não publique plantas de clientes, dados particulares, credenciais ou imagens sem autorização. Não invente certificações, obras ou resultados.

## Implementação e aceite

1. Leia o estado atual, o manifesto e o lockfile quando existirem. Para cada mudança funcional, registre comportamento, falhas previstas e critérios de aceite na especificação da funcionalidade antes do código.
2. Para a base inicial, prefira Vite, HTML semântico, TypeScript estrito e SCSS. Isole o carregamento de Three.js e da animação. Mantenha guias e referências fora da distribuição pública do site. Importe apenas os ativos usados.
3. Valide primeiro o fluxo estático. Teste depois rolagem reversa, dispositivos móveis, teclado, falha do 3D e links externos interceptados. Confira o CTA em 360 × 640 e 390 × 844 antes de qualquer interação.
4. Meça o build de produção. Mire até 300 KB na transferência inicial, incluindo até 80 KB de JS comprimido, mais até 3 MB para a experiência 3D. Registre ambiente, mediana e pior caso. Trate metas como metas até medir.
5. Execute os comandos existentes de tipos, testes e build aplicáveis. Informe o que foi verificado e o que ficou pendente. Nunca declare a LP publicada ou aprovada com base apenas na revisão de código.

## Fluxo Spec Kit

Consulte a [constituição](.specify/memory/constitution.md) e o [índice SDD](README.md). Na branch feature/sdd, a funcionalidade inicial fica em specs/001-recepcao. Se o ponteiro local estiver ausente, use o comando do README para selecioná-la. Confira o diretório resolvido antes de alterar arquivos. Mantenha as decisões gerais em docs/ e os critérios e tarefas da entrega em specs/. Use $speckit-analyze antes da implementação. Evite alterar arquivos gerados do kit para adaptar regras de produto.
