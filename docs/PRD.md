# Studio Thay Silva | Da planta à realidade.

**Proposta para revisão · 21/12/2026 · Campinas, SP**<br>
[Conteúdo e layout](DESIGN.md) · [Seis atos](MOTION.md) · [Arquitetura](ARCHITECTURE.md) · [Desempenho](PERFORMANCE.md) · [Aquisição e privacidade](AQUISICAO.md) · [Entrega e testes](TASKS.md) · [Spec 001](../specs/001-recepcao/spec.md)

## 1. Decisão de produto

A LP precisa responder a duas perguntas na primeira visita. “O Studio atende ao tipo de obra da minha empresa?” e “Como peço uma cotação?”. O visitante pode ir direto ao contato ou conferir a execução no refeitório industrial. A recepção virtual demonstra como pedra, mobiliário e circulação se relacionam. As fotografias documentam a experiência real.

**Proposta de valor.** Reunir na mesma conversa a reforma do espaço, as bancadas e os móveis sob medida. Para quem compra, uma questão concreta é saber se o recorte para uma cuba, a marcenaria de apoio e a passagem da equipe foram considerados juntos.

**Prioridade.** Captar pedidos de orçamento qualificados pelo WhatsApp. Objetivos secundários incluem entrar em processos de cadastro, ampliar a descoberta regional e permitir que um comprador compartilhe uma obra com quem aprova o investimento.

| Classificação | Como decidir |
| --- | --- |
| Obrigatório | Critério de aceite. Corrigir falhas antes de liberar a entrega correspondente. |
| Sugestão | Decisão reversível de projeto. Registrar o motivo de uma troca. |
| Hipótese | Expectativa sobre comportamento. Exige evidência de usuários ou operação comercial. |
| Em teste | Escolha técnica ou meta que depende de protótipo, aparelho ou dados de campo. |

## 2. Perfis de decisão e jornadas

Personas de trabalho a validar em conversas comerciais, sem atribuir dados demográficos.

| Perfil e origem provável | Dúvida que impede a compra | Caminho mais curto | Sinal de intenção |
| --- | --- | --- | --- |
| Manutenção industrial, Google ou indicação | Como tratar os horários de operação? | Serviços → refeitório → conversa | Informa setor e janela disponível |
| Expansão de lojas e restaurantes, anúncio no celular | Conseguem adaptar atendimento e balcões? | Abertura → WhatsApp | Informa cidade e tipo de unidade |
| Compras e suprimentos, carta ou portal | Quem recebe as exigências do cadastro? | Link direto para Empresas → contato corporativo | Envia instruções de homologação |
| Arquitetura e engenharia, portfólio compartilhado | Como tratar o encontro da pedra com o móvel? | Estudo → especialidades → detalhes da obra | Oferece medidas ou desenho |

**Hipóteses.** A animação pode ajudar a entender a oferta integrada. Uma legenda precisa de obra pode gerar mais confiança do que uma seção genérica de diferenciais. Testar pedindo a compradores que expliquem os serviços, distingam maquete de obra e encontrem o contato sem orientação. Registrar erros e tempo para concluir. Um visitante que pula a cena e pede orçamento percorreu uma jornada válida.

## 3. Escopo e sucesso

**MVP comercial obrigatório.** Página estática navegável, primeiro CTA direto para WhatsApp confirmado, recepção identificada em quadro estático, serviços, portfólio autorizado, orientação de atendimento e cadastro, contato final, identificação, privacidade e SEO básico. A primeira entrega técnica 001 isolada ainda não constitui o MVP. Sem WhatsApp validado, usar e-mail confirmado em prévia ou contingência identificada. Não iniciar mídia prometendo WhatsApp enquanto esse destino estiver pendente.

**Experiência completa.** Entregar a sequência reversível em seis atos nos dispositivos aprovados. A prova de conceito entra em 001. Ativar a cena em produção após comparar com a base estática. Uma publicação antecipada do MVP deve indicar que o 3D permanece pendente. A alternativa acessível continua disponível em todas as fases.

**Sugestões posteriores.** Formulário opcional, FAQ com dúvidas recorrentes e testes de variantes. Fora do escopo inicial ficam CRM, login, CMS, cálculo de preço, envio automático, backend e contratação de mídia.

**Medição comercial.** Propor como qualificada uma conversa real com demanda empresarial, serviço e local identificados, após avaliação de aderência pelo responsável. Separar cadastro de fornecedor. Contar uma oportunidade por empresa e obra, deduplicada pela equipe. No período, acompanhar volume qualificado, qualificados ÷ conversas comerciais únicas e investimento ÷ qualificados atribuíveis à campanha. Se faltar atribuição ou denominador, registrar indisponível. Levantar linha de base antes de fixar metas. Cliques e conclusão da cena são diagnósticos.

## 4. Contrato de produto

Todos os requisitos a seguir são obrigatórios no escopo indicado. Os identificadores FR e SC da [entrega 001](../specs/001-recepcao/spec.md) são locais àquela especificação.

| ID | Entrega | Requisito e verificação |
| --- | --- | --- |
| RF01 | 001 | Oferta e contato em HTML antes da rolagem. Ativar o destino sem scripts, com uma ação no link direto. |
| RF02 | 001 | Cena autoral, reversível, pulável e identificada. Voltar a qualquer ato e escapar até Serviços. |
| RF03 | 002 | Abrir âncoras de serviço e portfólio sem atravessar a animação. Ler o caso único sem JS. |
| RF04 | 003 | Repetir CTA ao final. Oferecer contato de compras distinto. Exibir endereço alternativo copiável se o aplicativo não abrir. |
| RF05 | 003 | Se houver formulário, permitir omissão de todos os campos, revisão e cancelamento. Preservar o link direto. |
| RF06 | 004 | Entregar metadados e conteúdo indexável. Condicionar eventos opcionais à escolha de privacidade. |
| RNF01 | 001–005 | Atender aos critérios aplicáveis de WCAG 2.2 AA. Testar teclado, leitor, zoom, movimento reduzido e contraste manualmente. |
| RNF02 | 001 e 005 | Apresentar evidência dos orçamentos de desempenho, compatibilidade e recuperação. |
| RNF03 | 002–005 | Preservar autoria, dados de clientes e transparência. Revisar cada foto, afirmação, URL externa e evento. |

## 5. Histórias além da abertura

| História | Dado | Quando | Então |
| --- | --- | --- | --- |
| 002 · Como gestor, quero verificar experiência | Chego por #portfolio sem JS | Leio as legendas | Reconheço uma única obra e a participação do Studio, sem confundir com a recepção |
| 003 · Como comprador, quero cadastrar o Studio | Chego por #empresas | Aciono o contato | Posso informar o canal de cadastro e os documentos exigidos sem pedir preço |
| 003 · Como lojista, quero informar o escopo | Tenho uma descrição com acentos, & e + | Reviso e abro a conversa | O texto permanece íntegro. Posso editar ou desistir sem envio |
| 003 · Como visitante sem app, quero outra opção | O link externo não abre | Volto à seção de contato | Vejo e posso copiar o canal alternativo, sem perder a página |
| 004 · Como visitante, quero recusar medição | Ainda não escolhi ou recusei | Exploro o portfólio e aciono o CTA | Não há disparo de tags opcionais. A navegação continua disponível |
| 005 · Como visitante de anúncio, quero contato rápido | Abro pelo navegador interno com rede lenta | Toco na ação antes do 3D | A transição externa é iniciada sem aguardar cena ou rastreamento |

## 6. Conflitos e critérios de decisão

| Problema | Impacto | Alternativas | Custo da escolha | Recomendação | Validação |
| --- | --- | --- | --- | --- | --- |
| Imersão longa antes da prova real | Esconde a informação procurada | Fixar toda a tela ou só a cena | Menos controle cinematográfico ao liberar texto | **Obrigatório** preservar CTA e salto. **Em teste** duração curta no celular | Comparar tempo até contato e chegada ao caso com e sem cena |
| Realismo versus 3 MB | Atraso e pressão de memória | GLB completo, híbrido ou pôster | Híbrido perde liberdade de câmera | **Em teste** geometria simples, luz pré-calculada e pôster de contingência | Medir transferência total, memória, quadros e leitura dos materiais |
| Carregar cedo ou sob demanda | Disputa com LCP ou cena atrasada | Pré-carregar tudo ou iniciar após pintura | Quem rola rápido pode ver só o quadro estático | **Sugestão** preparar só se visível e elegível, sem mover o usuário de volta | Simular rolagem imediata em rede lenta |
| Logo rasterizado versus transformação | Deformação da assinatura | Vetor aprovado ou dissolução | Vetor exige preparação | **Obrigatório** preservar original. Dissolver provisoriamente até validar os traços | Comparar primeiro e último atos com a marca oficial |
| Qualificar antes do contato | Abandono e exposição de dados | Formulário obrigatório, opcional ou link | Link simples fornece menos contexto | **Obrigatório** contato direto. **Hipótese** formulário opcional melhora qualidade | Comparar conversas qualificadas e desistências por variante |
| Medição versus privacidade e velocidade | Scripts extras e perda de confiança | Métricas manuais ou tags após escolha | Atribuição parcial | **Sugestão** começar manual e ativar tags por finalidade após revisão | Auditar rede antes e depois da escolha e medir custo das tags |
| Fonte editorial versus estabilidade | Texto muda de largura e desloca ação | Fonte local licenciada ou sistema | Menor fidelidade com sistema | **Em teste** manter marca em imagem e limitar fontes críticas | Bloquear fontes e conferir dobra, CLS e legibilidade |
| Conceito exuberante versus credibilidade | Maquete interpretada como obra | Separação por legenda ou seção | Mais espaço editorial | **Obrigatório** rotular e manter caso real separado | Pedir ao visitante que identifique o que foi executado |
| CTA persistente versus espaço útil | Oculta conteúdo, foco ou teclado | Barra fixa ou link no cabeçalho | Menos destaque no cabeçalho | **Sugestão** exibir link compacto só após a ação sair de vista | Conferir paisagem, teclado aberto e zoom com foco no último campo |
