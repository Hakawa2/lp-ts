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

## Viabilidade por meta

Todas as estimativas dependem de testes. Para a base inicial, reservar até 50 KB para HTML e CSS, 80 KB para JS, 130 KB para imagem e 40 KB para fontes e demais recursos. Este é um ponto de partida de 300 KB. Qualquer tag crítica entra na soma. Comparar tamanho de transferência em rede e tamanho de recursos separadamente.

| Meta | Parecer preliminar | Experimento |
| --- | --- | --- |
| 300 KB iniciais | Apertada com fotografia e fontes | Comparar marca local e pôster AVIF ou WebP responsivo. Evitar lazy loading do elemento LCP |
| 80 KB JS | Plausível sem 3D ou marketing no pacote inicial | Auditar imports, preload automático e dependências compartilhadas |
| 3 MB adicionais | Alto risco com texturas e vegetação | Medir geometria, runtime, luz, decodificadores e texturas juntos. Reduzir mapas antes de sacrificar a silhueta |
| FCP 1,2 s | Dependente de rede e servidor | Medir TTFB, CSS bloqueante e fontes com cache frio |
| LCP 1,8 s | Agressiva em acessos por mídia móvel | Inspecionar candidato final, atraso de descoberta e competição com a cena |
| CLS 0,05 | Plausível com espaço reservado | Trocar fontes, pôster, canvas e aviso de privacidade durante o teste |
| INP 150 ms | Incerta até haver tráfego | Medir cliques durante decodificação. Separar tarefas longas. Acompanhar p75 em campo |
| 60 fps desktop, ≥30 mobile | Sensível à GPU, calor e DPR | Em tela de 60 Hz, acompanhar orçamento de 16,7 e 33,3 ms e intervalos p95 por ato. Registrar quadros perdidos |
| Lighthouse mobile ≥95 e desktop ≥98 | Aspiracional, especialmente com terceiros | Rodar Lighthouse CI na prévia, fixando versão e perfil, com e sem tags |
| Lighthouse acessibilidade ≥95 | Meta de auditoria automatizada | Complementar com revisão manual dos critérios AA aplicáveis |
| Lighthouse SEO 100 | Plausível em produção indexável | Auditar URL pública e registrar bloqueio intencional em prévia. Não inferir posição na busca |

**Decisão de ativação.** Comparar A, base estática, B, 3D otimizado, e, se necessário, C, SVG com quadro final pré-renderizado. Usar o mesmo texto, origem e CTA. Testar primeira visita e retorno, rede lenta e rolagem imediata. Não solicitar todas as variantes de uma vez. Só habilitar B por padrão no perfil em que preservar contato, estabilidade, fluidez e limites de laboratório ou houver exceção documentada para meta não bloqueante. Em falha, manter A. Nunca dispensar os testes de contato e acessibilidade. Revisar com [Web Vitals](https://web.dev/articles/vitals?hl=pt-br) quando houver volume de campo.
