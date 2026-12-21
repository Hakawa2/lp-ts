# Tarefas | 001

## Base
- [x] T001 Preparar package.json, tsconfig.json e vite.config.ts com scripts de tipos, build, Vitest e Playwright.
- [x] T002 Configurar perfis mobile, desktop e JavaScript desativado em playwright.config.ts.

## US1 · Orçamento
- [x] T003 [P] [US1] Testar WhatsApp confirmado, e-mail alternativo, codificação e ausência de canal em tests/unit/contact.test.ts.
- [x] T004 [P] [US1] Testar posição, toque, foco e navegação interceptada sem JS em tests/hero.spec.ts.
- [x] T005 [US1] Gerar destino estático com validação no build em src/contact.ts e vite.config.ts.
- [x] T006 [US1] Montar abertura, link, pôster e destinos de serviços e contato em index.html e src/styles/hero.scss.
- [x] T007 [US1] Registrar primeira medição e capturas no relatório specs/001-recepcao/results.md.

## US3 · Acesso independente
- [x] T008 [US3] Cobrir teclado, movimento reduzido, carregamento tardio e falha de cena em tests/fallback.spec.ts.
- [x] T009 [US3] Implementar salto para serviços, recuperação e descarte em index.html e src/main.ts.

## US2 · Recepção
- [x] T010 [P] [US2] Definir planta em metros e validar alinhamento dos volumes em src/scene/layout.ts e tests/unit/layout.test.ts.
- [x] T011 [P] [US2] Validar e implementar interpolação reversível em tests/unit/progress.test.ts e src/motion/progress.ts.
- [x] T012 [US2] Montar geometria, materiais, câmera e descarte em src/scene/index.ts.
- [x] T013 [US2] Conectar cena sob demanda e rolagem em src/main.ts. Testar reentrada e perda de contexto em tests/fallback.spec.ts.
- [x] T014 [US2] Manter o acesso compacto ao orçamento após a saída do CTA inicial em index.html e src/styles/hero.scss. Testar foco e sobreposição em tests/hero.spec.ts após T006 e antes de T015.
- [x] T015 [US2] Capturar os seis enquadramentos nos dois sentidos em tests/scene.spec.ts.

## Acesso contínuo e aceite
- [ ] T016 [US3] Após T013 e T014, testar o fluxo com leitor de tela, zoom e navegadores reais da matriz de docs/TASKS.md. Registrar os resultados em specs/001-recepcao/results.md.
- [ ] T017 Medir memória, repouso e tempo até CTA. Comparar os perfis estático e 3D em specs/001-recepcao/results.md e registrar exceções no PR.

T001–T002 precedem as histórias. T003 e T004 podem avançar juntos. Após T007, testar US3 antes da integração final. T010 e T011 podem avançar em paralelo. T013 depende de T009, T011 e T012. Executar T015 após T013. Concluir T017 após T015, T014 e T016. T007 valida a primeira fatia técnica. O aceite de 001 depende do conjunto completo.

## Rastreabilidade

| Critério | Tarefas |
| --- | --- |
| FR-01 | T001, T004, T006 |
| FR-02 | T003, T005, T006 |
| FR-03 | T010, T011, T012, T013, T015 |
| FR-04 | T013, T015, T014 |
| FR-05 | T008, T009, T016 |
| FR-06 | T008, T009, T013 |
| SC-01 | T002, T004, T006, T016 |
| SC-02 | T011, T015 |
| SC-03 | T007, T017 |
| SC-04 | T002, T008, T014, T016 |

- [x] T030 [US2] Verificar marca no topo, retorno ao início e reserva do pôster para o modo estático.
