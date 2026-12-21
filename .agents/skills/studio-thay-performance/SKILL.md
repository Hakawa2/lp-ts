---
name: studio-thay-performance
description: Definir e verificar orçamento de performance da landing page do Studio Thay Silva, otimização de WebGL, Core Web Vitals, Lighthouse e entrega por CDN.
---

# Studio Thay Silva · Desempenho

## Comparar com a base estática
Executar o build de produção. Medir primeiro sem cena, depois com cena no mesmo perfil. Documentar dispositivo, navegador, viewport, rede, limitação de CPU, cache e versão do build. Fazer pelo menos três execuções frias por perfil e registrar mediana e pior caso. Diferenciar laboratório e campo.

| Meta do projeto | Valor |
| --- | --- |
| Transferência inicial comprimida, incluindo fontes, imagem inicial e terceiros | ≤300 KB |
| JavaScript inicial comprimido, incluído no total | ≤80 KB |
| Cena adicional completa incluindo bibliotecas, decodificadores e texturas | ≤3 MB |
| FCP e LCP | ≤1,2 s e ≤1,8 s |
| CLS e INP de campo no percentil 75 | ≤0,05 e ≤150 ms |
| Lighthouse mobile e desktop | ≥95 e ≥98 |
| Cena ativa em desktop e celular intermediário | 60 e pelo menos 30 fps |

Tratar como metas. Não inferir INP de campo de TBT. Contabilizar respostas de rede pelo tamanho transferido e registrar separadamente bytes e memória decodificada. Medir tempo até CTA utilizável e até primeiro quadro 3D, incluindo rolagem antes de carregar. Verificar se o orçamento abre imediatamente com a cena bloqueada.

## Corrigir por evidência
Inspecionar waterfall, tarefas longas, custo de compilação, chamadas de desenho, memória e intervalos entre quadros. Remover dependências iniciais, reservar layout, priorizar apenas o LCP e atrasar métricas dispensáveis. Usar cache imutável para arquivos versionados, revalidar HTML e conferir compressão no host.

Se o tempo de quadro permanecer acima de 33 ms no celular, reduzir DPR, sombras e resolução de texturas em etapas. Evitar oscilação com intervalo de recuperação. Interromper frames em repouso e fora da tela. Em falhas persistentes oferecer pôster, texto e CTA sem canvas. Repetir medições e listar orçamento, observado, diferença, ação e reteste.
