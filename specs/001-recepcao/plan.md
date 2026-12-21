# Plano técnico | 001

Basear no [escopo](spec.md), na [arquitetura](../../docs/ARCHITECTURE.md) e na [direção de arte](../../docs/DESIGN.md). Um projeto Vite com TypeScript estrito, SCSS, Vitest e Playwright. Adicionar Three.js e controle por scroll apenas na etapa de cena. Sem persistência ou API nesta entrega.

## Sequência

1. US1. Resolver o endereço no build em src/contact.ts. Testar confirmação de canal e codificação. Criar index.html com link direto, pôster e seção mínima de serviços. Verificar o fluxo com JavaScript desligado. Registrar a linha de base e preparar o acesso compacto quando a ação inicial sair da tela.
2. US3. Implementar âncora e destino de foco. Em src/main.ts isolar ativação, pausa, erro e desmontagem. Manter a composição estática quando faltar capacidade. Injetar falhas nos testes.
3. US2. Em src/scene usar planta comum e volumes em metros. Em src/motion implementar progresso determinístico e reversível. Conectar à rolagem nativa conforme [roteiro](../../docs/MOTION.md). Exibir a marca pelo CSS antes da inicialização e manter o pôster apenas no modo estático.
4. Repetir testes e medir nos seis marcos, com tecnologias assistivas e nos navegadores reais da matriz de docs/TASKS.md. Incluir no PR capturas, comparação de bytes e frames, riscos e pendências. Se a experiência exceder o orçamento, manter alternativa estática como opção de entrega.

## Revisão da constituição
A ação é independente da cena. O estudo é autoral e identificado. Acesso reduzido e recuperação têm história própria. Medir antes e depois. Relacionar cada mudança à [lista de tarefas](tasks.md). Sem exceções propostas.

## Dependências abertas
Confirmar canais antes de liberar produção. Obter a planta e a arte da marca para construir a geometria definitiva. Permitir teste preliminar com volumes simples e contatos simulados. Não publicar arte de cliente nem escolher provedor de hospedagem nesta etapa.
