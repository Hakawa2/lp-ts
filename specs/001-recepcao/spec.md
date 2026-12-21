# 001 | Abertura com orçamento e recepção conceitual

Estado proposto para revisão em 2026-12-21. Escopo limitado à primeira seção e à passagem para os serviços. Ver [produto](../../docs/PRD.md).

## US1 · Pedir orçamento imediatamente · P1
Como comprador que chegou pelo anúncio, quero entender a oferta e acessar o contato sem esperar a apresentação.

- FR-01. Mostrar título, linha de serviços e “Solicitar orçamento” no primeiro quadro.
- FR-02. Abrir o canal configurado com mensagem editável. Sem WhatsApp confirmado, levar ao contato alternativo verificado. Nunca enviar mensagem por conta própria.
- Aceite independente. Dado um celular 360 × 640 sem scripts, ao abrir a URL, o link inteiro está visível, recebe foco e chega ao destino correto mesmo sem rolar.

## US2 · Conhecer o projeto · P2
Como responsável por obras, quero acompanhar a evolução da planta até a recepção e entender que é um conceito.

- FR-03. Identificar o estudo conceitual e mostrar marca, planta, maquete e entrada em progressão reversível.
- FR-04. Preservar acesso ao orçamento e permitir retomar a leitura nos serviços.
- Aceite independente. Ao avançar e retornar ao mesmo ponto, o enquadramento se repete. Ao terminar, a marca está visível na parede e os serviços aparecem sem salto.

## US3 · Navegar sem animação · P1
Como visitante sensível a movimento ou em rede instável, quero ignorar a apresentação sem perder conteúdo.

- FR-05. Permitir pular com teclado e levar o foco a Serviços.
- FR-06. Em movimento reduzido, falha de carregamento ou perda do contexto gráfico, mostrar quadro estático sem espaço de rolagem vazio.
- Aceite independente. Com a cena bloqueada ou desativada, alcançar orçamento e serviços sem travamento. Se a carga terminar depois de pular, a página não retorna ao início.

## Sucesso
SC-01. Em todos os perfis de referência, atingir o contato com uma ativação do CTA, sem interação prévia. SC-02. Passar nos cinco quadros descritos em [movimento](../../docs/MOTION.md) nos dois sentidos. SC-03. Medir a base e a cena segundo [desempenho](../../docs/PERFORMANCE.md). Registrar dados indisponíveis como pendentes.
