# Movimento | Entrada na recepção

Calcular p entre 0 e 1 a partir da distância percorrida na seção. Preservar o scroll nativo. O trecho animado termina antes dos serviços. Calibrar duração em celular após teste, sem depender de hover.

| Progresso | Acontecimento | Verificação |
| --- | --- | --- |
| 0–15% | Marca no marfim | Oferta e orçamento já ativos |
| 15–25% | Transformação dos contornos em perímetro | Assinatura preservada, paredes alinhadas |
| 25–35% | Projeto em vista superior ganha bancadas, móveis, vegetação e cotas | Cotas desaparecem antes da elevação |
| 35–60% | Câmera inclina e volumes sobem | Paredes partem do piso sem esticar texturas |
| 60–90% | Avanço pelo acesso até a altura dos olhos | Evitar colisão com móveis e corte da bancada |
| 90–100% | Enquadramento da marca na parede | Luz estabiliza e página segue sem salto |

Usar a planta de 8 × 5,5 m com origem na quina esquerda do fundo. Para o desenho de origem com piso em (100,110) e 100 unidades por metro, projetar x=(u−100)/100 e z=(v−110)/100, usando Y para altura. Confirmar a origem ao importar o SVG final.

## Estados alternativos

- Se houver apenas PNG, dissolver para a planta sem deformar o logo. Exibir a marca desde a primeira pintura e reservar o pôster para o modo estático.
- Ao voltar, redimensionar ou restaurar a aba, recompor o quadro pelo progresso atual. Nunca reiniciar por cima da leitura.
- “Pular apresentação” deve ser âncora real para #servicos, com foco no título de destino. Sem WebGL ou com movimento reduzido, remover fixação e espaço extra.
- Capturar 0%, 25%, 35%, 60%, 90% e 100% nos dois sentidos e observar continuidade. Evitar transformar uma fotografia plana em falsa geometria.

## Direção de câmera e modelagem

Sugestão autoral para dar continuidade aos seis atos. A linha horizontal que sustenta os prédios passa a marcar o fundo da recepção. O desenho do balcão nasce em planta, vira o perfil da pedra e conduz o olhar à assinatura na parede. Testar se essa continuidade é percebida sem legenda.

| Ato | Câmera e material | Entrada e saída |
| --- | --- | --- |
| Identidade | Marca íntegra, sem perspectiva | Exibir sem carga gráfica. Separar só os contornos aprovados |
| Transformação | Vista ortográfica perpendicular ao piso | Parear vértices por segmento. Evitar deformar a assinatura |
| Projeto | Mesma vista, com traço fino para mobiliário | Preservar entrada livre. Remover anotações gradualmente |
| Construção | Inclinar em torno do balcão com distância ajustada para preservar escala | Extrudar paredes pela base, revelar ripas, pedra, vidro e luz |
| Imersão | Alinhar projeções antes de avançar. Seguir percurso livre à altura inicial de referência de 1,60 m | Evitar atravessar balcão, luminárias e paredes. Encurtar avanço em telas estreitas |
| Realização | Enquadramento frontal com foco na marca | Cessar renderização contínua. Liberar leitura sem esperar cronômetro |

Preparar volumes simples antes dos materiais finais. Separar no Blender piso, paredes, balcão, lâmina de pedra, ripas, mobiliário, vegetação e marca. Aplicar escala métrica, pivôs no apoio, normais e UVs. Testar primeiro a silhueta em cinza e o percurso, depois exportar GLB. Usar luz indireta pré-calculada e conferir se sombras de itens ainda ocultos não aparecem. Reservar o maior detalhe para a frente do balcão. Conferir a arte original no plano da marca, sem refazer a assinatura por geração de imagem.

Hipótese para celular com pouco espaço. Reduzir distância percorrida e usar cortes suaves entre plantas e quadros renderizados. Comparar com pôster simples. Preferir o pôster se a sequência exigir mais transferência ou prejudicar leitura. O modo de movimento reduzido permanece estático.
