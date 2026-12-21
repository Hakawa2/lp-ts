# Orçamento de desempenho

Metas do produto, ainda sem medições. Considerar KB decimal e transferência comprimida em cache frio.

| Indicador | Meta |
| --- | --- |
| Carga inicial com CSS, fontes, pôster e terceiros | ≤ 300 KB |
| JS inicial, incluído na carga inicial | ≤ 80 KB |
| Cena adicional com bibliotecas, GLB, texturas e decodificadores | ≤ 3 MB |
| FCP / LCP / CLS | ≤ 1,2 s / ≤ 1,8 s / ≤ 0,05 |
| INP de campo, p75 por perfil | ≤ 150 ms |
| Lighthouse desempenho, mobile / desktop | ≥ 95 / ≥ 98 |
| Cena ativa, celular intermediário / desktop | ≥ 30 / 60 fps |

## Protocolo

Medir build de produção com e sem 3D, no mesmo dispositivo e perfil de rede. Registrar commit, aparelho, viewport, versão do navegador, CPU, rede e host. Fazer três execuções frias por perfil. Reportar mediana e pior resultado. Identificar a cena por requisição, inclusive se iniciada cedo. Não descontar bytes que bloqueiam a primeira tela. Registrar tempo para CTA utilizável e primeiro quadro 3D separadamente.

Testar rolagem imediata, aquecimento, aba oculta e retorno. Inspecionar frames, chamadas de desenho e memória de texturas. Reduzir DPR, sombras e texturas por etapas se o tempo de quadro exceder 33 ms de forma sustentada no celular. Pausar fora da tela e em repouso. Recorrer ao pôster se necessário.

## Decisão

Registrar por indicador o alvo, valor, desvio, correção e reteste no PR. Não substituir INP real por TBT. Marcar dados de campo como pendentes até haver amostra. Falha do CTA bloqueia lançamento independentemente da nota. Documentar exceções antes de aceitar regressão.
