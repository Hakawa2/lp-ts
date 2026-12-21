# 001 | Abertura com orçamento e recepção conceitual

Proposta de 21/12/2026 para revisão. Escopo de [RF01 e RF02](../../docs/PRD.md) com RNF01 e RNF02 aplicados à primeira seção. O MVP comercial inclui entregas posteriores.

## US1 · Pedir orçamento imediatamente · P1

Como comprador que chegou pelo anúncio, quero entender a oferta e acessar o contato sem esperar a apresentação.

- FR-01. Mostrar título, serviços, link “Solicitar orçamento” e canal no HTML inicial. Ação com pelo menos 48 px de altura, foco visível e centro livre para toque.
- FR-02. Resolver no build WhatsApp confirmado com mensagem editável ou, na contingência, âncora de contato com e-mail verificado e texto correspondente. Bloquear o build de produção quando não houver destino confirmado. Nunca enviar automaticamente.

**Aceite.** Dado o topo a 360 × 640, 390 × 844 ou 1440 × 900 com fonte padrão, quando a página abre mesmo sem JS, então o link inteiro cabe na primeira tela. Dado o canal configurado, quando aciono por toque ou teclado, então a navegação chega ao destino esperado sem aguardar métricas. Dado que nenhum canal foi confirmado, quando preparo a produção, então recebo erro acionável.

## US2 · Conhecer o projeto · P2

Como responsável por obras, quero acompanhar o espaço do traço inicial ao balcão e entender que é um conceito.

- FR-03. Identificar a recepção autoral de 44 m² como estudo conceitual. Percorrer identidade, transformação, projeto, construção, imersão e realização em ambos os sentidos. Na abertura animada, exibir a marca desde o primeiro quadro e ao voltar ao topo. Reservar a recepção pronta para o fim da sequência.
- FR-04. Preservar acesso ao orçamento durante a cena e liberar a leitura nos serviços sem espera. Não cobrir conteúdo ou foco com o acesso persistente.

**Aceite.** Dada uma cena ativa, quando avanço e volto ao mesmo marco, então recupero o enquadramento sem reiniciar a apresentação. Quando termino, então vejo a marca na parede e sigo aos serviços sem salto. Quando a ação inicial sai de vista, então há contato compacto acessível.

## US3 · Navegar sem animação · P1

Como visitante sensível a movimento ou em rede instável, quero ignorar a apresentação sem perder acesso ao conteúdo.

- FR-05. Permitir pular com teclado até o título de Serviços. Respeitar entrada direta por âncora.
- FR-06. Em movimento reduzido, falha da cena ou perda de contexto, mostrar quadro estático sem espaço vazio. Não retomar animação depois de o visitante ter pulado.

**Aceite.** Dado um carregamento tardio, quando pulo a apresentação, então o foco permanece em Serviços após a carga. Dada uma falha ou preferência de movimento reduzido, quando navego até o contato, então a página mantém leitura, foco e ação sem fixação residual.

## Sucesso verificável

- SC-01. Atingir o destino indicado com uma ativação a partir da primeira tela nos perfis acima. Testar também nos navegadores reais da [matriz](../../docs/TASKS.md).
- SC-02. Conferir os seis marcos em ambos os sentidos segundo o [roteiro](../../docs/MOTION.md).
- SC-03. Comparar base e cena conforme [desempenho](../../docs/PERFORMANCE.md), incluindo tempo até CTA, memória e repouso. Registrar dados não medidos como pendentes.
- SC-04. Revisar teclado, leitor de tela, foco, contraste, zoom e retorno de navegação nos perfis de aceite. Sem bloqueio do fluxo por canvas, cabeçalho ou scripts.
