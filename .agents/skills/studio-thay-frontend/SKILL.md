---
name: studio-thay-frontend
description: Construir ou revisar o front-end da landing page Studio Thay Silva com HTML semântico, Vite, TypeScript, SCSS, módulos sob demanda e integração com WhatsApp.
---

# Studio Thay Silva · Front-end

## Organizar a entrega
Verificar o projeto, scripts e lockfile existentes. Para projeto novo preferir Vite com TypeScript estrito, HTML e SCSS modular. Preservar o framework do repositório se já existir. Registrar comportamento, estados de erro e critérios de aceite antes de implementar.

- Escrever no HTML a navegação por âncoras, título “Da planta à realidade.”, serviços, CTA “Solicitar orçamento”, opção de pular, portfólio real e contato. Usar studio-thay-brand e studio-thay-conversion. Manter o primeiro link funcional sem hidratação nem scripts. Resolver destino no build e validar a configuração antes de publicar.
- Separar conteúdo, tokens, contato, métricas, controle de rolagem e renderizador. Definir um contrato para montagem, atualização por progresso, resize e descarte. Usar import() para 3D após a primeira pintura e avaliação de capacidade. Evitar importação indireta de Three.js pelo módulo inicial.
- Adotar CSS Grid com ordem de leitura natural, rem e clamp. Evitar altura fixa que corte texto. Reservar dimensões para imagens. Manter canvas decorativo fora da ordem de foco, sem interceptar cliques. Considerar safe areas, teclado virtual e mudança de orientação.
- Conservar o conteúdo completo quando JS falhar. Se o renderizador falhar, remover pin e espaço residual. Descartar listeners, observadores e timelines em desmontagem e HMR.
- Executar verificação de tipos separada do build, testes e prévia de produção. Conferir caminhos no endereço final, cache e carregamento dos arquivos GLB. Reportar testes realmente executados, regressões e pendências.
