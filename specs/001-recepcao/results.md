# 001 · Primeira dobra

Prévia para revisão. O render abre a página e permanece como alternativa estática. O primeiro movimento revela a assinatura. O PNG oficial se dissolve enquanto o perímetro é traçado. O modelo interativo é uma interpretação em geometria procedural, com materiais simplificados. A iluminação e o mobiliário ainda diferem do render.

[Desktop](../../docs/previews/desktop.webp) · [Celular](../../docs/previews/mobile.webp) · [Celular compacto](../../docs/previews/compact.webp) · [Percurso](../../docs/previews/percurso.webp)

## Build e teste local

Vite em produção, e-mail de contingência configurado apenas no ambiente. O CTA leva a #orcamento e o link final abre o cliente de e-mail. A validação de formato não confirma a titularidade. Conferir o número de WhatsApp com o Studio antes da campanha.

| Recursos | Estimativa de transferência |
| --- | ---: |
| HTML, CSS e JS com gzip | 8,99 KB |
| Duas fontes WOFF2, logo e render WebP | 162,58 KB |
| Total inicial com JS | 171,57 KB |
| JS inicial isolado | 2,09 KB |
| Three.js e cena adicionais | 144,17 KB gzip |

Soma dos artefatos do build em KB decimais, sem cabeçalhos. O SVG está embutido no HTML. O módulo de cena tem 562 KB antes da compressão e gera alerta do Vite. O download começa após o início da rolagem na apresentação. Não houve medição em CDN.

### Amostragem de laboratório

Chromium headless, SwiftShader, servidor HTTP local sem limitação de rede, três contextos novos por tamanho. Valores em mediana / pior caso. Tempo do início da navegação até o primeiro quadro em que o link mede pelo menos 48 px, cabe na tela e recebe toque no ponto sondado. Heap JS pelo CDP antes da rolagem e após renderizar em 62,5% do percurso, sem forçar coleta de lixo.

| Tela | CTA (ms) | Heap inicial (MB) | Heap com cena (MB) |
| --- | ---: | ---: | ---: |
| 390 × 844 | 27,7 / 50,9 | 1,4 / 1,4 | 5,9 / 7,7 |
| 1440 × 900 | 30,3 / 38,9 | 1,4 / 1,4 | 8,2 / 9,0 |

Nas seis execuções, zero chamadas adicionais a drawElements durante 500 ms em repouso depois de estabilizar a cena. Essa amostra não mede memória da GPU, vazamentos de longo prazo, FPS ou tempo de carregamento em rede móvel.

## Verificação

- Build e quatro testes unitários. O comando de build inclui TypeScript estrito.
- Playwright em 360 × 640, 390 × 844 e 1440 × 900, com e sem JS para o orçamento. Capturas de ida e volta nos três tamanhos com JS.
- Desktop com movimento reduzido, teclado, navegação direta, salto durante download, falha de rede, ausência de WebGL e perda de contexto.
- T016 e T017 seguem abertas. Validar leitor de tela, zoom, Safari iOS, Chrome Android, navegadores internos da Meta, rede móvel, Lighthouse, estabilidade de memória e tempo de quadro nos aparelhos. Revisar o acabamento visual e comparar o destino comercial real antes da publicação.
