---
name: studio-thay-motion
description: Coreografar a transformação do logo em planta, elevação 3D e entrada na recepção por scroll na LP do Studio Thay Silva. Usar com GSAP, ScrollTrigger ou implementação nativa.
---

# Studio Thay Silva · Movimento

## Definir uma progressão reversível
Preservar a rolagem nativa e expor setProgress(p) com p limitado a [0,1]. Usar a posição atual para recalcular toda a cena, inclusive ao voltar, redimensionar, recarregar no meio ou pular. Manter “Da planta à realidade.” e “Solicitar orçamento” visíveis no HTML inicial. Omitir qualquer introdução bloqueante.

1. De 0 a 0,15, apresentar a marca em marfim. Usar caminhos vetoriais validados dos prédios, mantendo a assinatura separada. Se houver só PNG, preservar o original e usar uma passagem suave para os traços da planta.
2. De 0,15 a 0,35, levar segmentos às paredes da planta em vista superior. Desenhar detalhes e retirar cotas antes de elevar a cena.
3. De 0,35 a 0,60, inclinar a câmera enquanto paredes e divisórias sobem a partir do piso. Revelar volumes, marcenaria e pedra. Não esticar texturas.
4. De 0,60 a 0,90, aproximar a câmera pelo eixo do acesso até a altura de olhos, olhando para a marca acima do balcão. Verificar colisões, plano próximo e continuidade da perspectiva.
5. De 0,90 a 1, estabilizar a luz e liberar a seção para conteúdo institucional e portfólio. Garantir continuidade visual e evitar saltos do layout.

Usar os intervalos como ponto de partida. Ajustar a duração no celular após testes. Evitar scroll artificial, giros, zoom abrupto, áudio automático ou animações dependentes de hover. Oferecer “Pular apresentação” como âncora real, sem retenção de foco. Para movimento reduzido ou falha, desmontar pin e espaçadores e mostrar um quadro estático. Testar extremos e pontos intermediários com toque, teclado e rolagem rápida.
