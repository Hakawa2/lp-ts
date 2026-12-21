---
name: studio-thay-qa
description: Testar a landing page do Studio Thay Silva com Playwright, Vitest e auditorias de acessibilidade, orçamento WhatsApp, experiência de scroll, Three.js e regressões de desempenho.
---

# Studio Thay Silva · Qualidade

## Priorizar a conversão
Abrir o build de produção a partir do topo, sem estado salvo. Cobrir 320 × 568, 360 × 640, 390 × 844, 768 × 1024 e 1440 × 900. Testar zoom de 200% e orientação horizontal. Usar Playwright com getByRole('link', {name: 'Solicitar orçamento', exact: true}) dentro da abertura. Verificar posição antes de scroll ou click automático.

1. Com JS desativado e depois bloqueando GLB, texturas e WebGL, conferir texto e link inicial. A caixa deve ficar inteira no viewport de referência, ter pelo menos 48 px de altura e receber toque no centro segundo elementFromPoint. Conferir contraste, ordem de Tab, foco e Enter. Não permitir canvas ou banners sobre o link.
2. Interceptar navegação externa para não enviar mensagens. Conferir protocolo, domínio wa.me, número confirmado e texto decodificado com acentos. Com número pendente verificar #orcamento, contato alternativo e aviso de pendência. Cobrir mensagem com &, +, quebra de linha e campos vazios. Testar geração de URL em Vitest.
3. Validar a ação final, formulário opcional, ausência de duplicidade de clique e de dados pessoais em eventos. Bloquear ferramenta analítica e repetir. Não registrar cliques como pedidos enviados.

## Revisar o percurso
Capturar marca, planta, elevação, aproximação e enquadramento final. Testar rolagem reversa, recarga no meio, perda de contexto, troca de aba e desmontagem. Em reduced motion verificar quadro estático, ausência de pin e navegação por teclado. Conferir âncora de pular, foco no destino e ausência de rolagem horizontal. Medir conforme studio-thay-performance e conferir metadados com studio-thay-seo.

Relatar cenário, ambiente, esperado, observado, evidência e prioridade. Tratar CTA inacessível, número incorreto e navegação bloqueada como impeditivos de lançamento. Marcar cenários sem execução como pendentes, sem declarar aprovação por inspeção de código.
