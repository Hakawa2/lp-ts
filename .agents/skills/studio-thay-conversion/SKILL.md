---
name: studio-thay-conversion
description: Implementar ou revisar o CTA de orçamento, links de WhatsApp, formulário e eventos de conversão da LP do Studio Thay Silva, inclusive na abertura animada.
---

# Studio Thay Silva · Conversão

## Garantir a ação principal
- Renderizar no HTML inicial “Solicitar orçamento” como link visível logo após a proposta de valor, acima da dobra em 360 × 640, 390 × 844 e desktop. Manter o link no fluxo e acima do canvas, utilizável por toque, teclado e sem JavaScript. Reservar no mínimo 48 px de altura. Não condicionar a rolagem, animação, consentimento analítico ou formulário.
- Usar o estilo de assets/cta.css. Aplicar cobre sobre marfim com texto claro, foco duplo, seta discreta decorativa e cantos pouco arredondados. Exibir “Pelo WhatsApp” próximo ao botão para esclarecer o destino. Não animar o botão junto do modelo.
- Usar href estático https://wa.me/NUMERO?text=MENSAGEM com DDI, DDD e número em dígitos. Codificar uma vez com encodeURIComponent durante o build. Mensagem sugerida “Olá, Studio Thay Silva! Gostaria de solicitar um orçamento para uma reforma na minha empresa.” Testar a URL decodificada e o número exato. Abrir a conversa sem enviar a mensagem.
- Há divergência entre o telefone do CNPJ e o do Instagram. Usar uma configuração única confirmada pelo responsável. Sem confirmação, apontar provisoriamente para #orcamento com contato funcional por e-mail, retirar menções de destino WhatsApp e informar a pendência. Nunca publicar número presumido ou link vazio.

## Durante e após a experiência
Manter acesso no cabeçalho após o CTA principal sair de vista e repetir a ação ao final. Evitar duplicação simultânea, sobreposição de conteúdo e conflito com o teclado móvel. Oferecer formulário opcional com empresa, cidade, serviço e breve descrição. Permitir revisar o texto antes do envio. Não gravar dados de contato em métricas.

Medir quote_click com placement hero, header ou footer e canal. Não bloquear a navegação. Deduplicar eventos e respeitar a escolha de consentimento. Separar clique, conversa efetiva e orçamento qualificado. Testar o clique com WebGL indisponível, bloqueador e rede lenta, sem enviar mensagens reais.
