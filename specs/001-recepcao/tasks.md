# Tarefas | 001

## Base
- [ ] T001 Preparar package.json, tsconfig.json e vite.config.ts com scripts de tipos, build, Vitest e Playwright.
- [ ] T002 Configurar perfis mobile, desktop e JavaScript desativado em playwright.config.ts.

## US1 · Orçamento
- [ ] T003 [P] [US1] Testar WhatsApp confirmado, e-mail alternativo, codificação e ausência de canal em tests/contact.test.ts.
- [ ] T004 [P] [US1] Testar posição, toque, foco e navegação interceptada sem JS em tests/hero.spec.ts.
- [ ] T005 [US1] Gerar destino estático com validação no build em src/contact.ts e vite.config.ts.
- [ ] T006 [US1] Montar abertura, link, pôster e destinos de serviços e contato em index.html e src/styles/hero.scss.
- [ ] T007 [US1] Registrar primeira medição e capturas no relatório specs/001-recepcao/results.md.

## US3 · Acesso independente
- [ ] T008 [US3] Cobrir teclado, movimento reduzido, carregamento tardio e falha de cena em tests/fallback.spec.ts.
- [ ] T009 [US3] Implementar salto para serviços, recuperação e descarte em index.html e src/main.ts.

## US2 · Recepção
- [ ] T010 [P] [US2] Definir planta em metros e validar alinhamento dos volumes em src/scene/layout.ts e tests/layout.test.ts.
- [ ] T011 [P] [US2] Validar e implementar interpolação reversível em tests/progress.test.ts e src/motion/progress.ts.
- [ ] T012 [US2] Montar geometria, materiais, câmera e descarte em src/scene/index.ts.
- [ ] T013 [US2] Conectar cena sob demanda e rolagem em src/main.ts. Testar reentrada e perda de contexto em tests/fallback.spec.ts.
- [ ] T014 [US2] Capturar os cinco enquadramentos nos dois sentidos em tests/scene.spec.ts.

## Aceite
- [ ] T015 Comparar os perfis estático e 3D em specs/001-recepcao/results.md e registrar exceções no PR.

T001–T002 precedem as histórias. T003 e T004 podem avançar juntos. Após T007, testar US3 antes da integração final. T010 e T011 podem avançar em paralelo. T013 depende de T009, T011 e T012. Concluir com T014 e T015. A entrega mínima independente termina em T007 com o fluxo estático validado.
