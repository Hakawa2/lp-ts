# Backlog de entregas

Este documento organiza entregas. Cada pasta de specs mantém a lista executável da respectiva funcionalidade. Marcar uma entrega concluída só após evidência de aceite.

| Ordem | Entrega | Critério de saída |
| --- | --- | --- |
| 001 | [Abertura e recepção](../specs/001-recepcao/tasks.md) | CTA estático funcional, prova 3D reversível e comparação de desempenho |
| 002 | Serviços e portfólio | Fotos liberadas, legendas revisadas e distinção entre conceito e obra |
| 003 | Contato e cadastro de fornecedores | Canal confirmado, formulário opcional, validação e métricas autorizadas |
| 004 | SEO e distribuição | Domínio, canonical, metadados, sitemap e teste da prévia no host |
| 005 | Aceite e lançamento | Testes em aparelhos reais, orçamento de recursos revisado e aprovação da publicação |

Enquanto a primeira entrega avança, coletar contato oficial, arquivos vetoriais, licenças e permissões de uso. Não exigir esses ativos para testar a versão estática com dados simulados. Especificar as entregas seguintes quando seus escopos forem definidos.

## Marcos e responsabilidades

- **Prova técnica 001.** Desenvolvedor entrega a base acionável primeiro e um protótipo de seis atos em seguida. Medir os dois separadamente.
- **MVP comercial.** Reunir base de 001, obra e serviços de 002, contatos de 003, SEO e privacidade de 004 e aceite de 005. O Studio valida fatos, permissões e canais. O desenvolvedor registra resultados e caminho de reversão. Tags, formulário e FAQ são opcionais.
- **Ativação 3D.** Liberar por perfil após os [testes de desempenho](PERFORMANCE.md). Permitir desativar a cena independentemente do conteúdo e retestar o caminho estático.
- **Otimização.** Após uma linha de base, comparar variantes com o mesmo canal, período e perfil. Com pouco volume, usar observação qualitativa e evitar atribuir causalidade a diferenças pequenas.

## Definition of Ready

Uma história pode começar quando há objetivo e usuário, requisito identificado, critérios observáveis, dependências com responsável, estados alternativos e forma de testar. Simulações podem substituir destinos em desenvolvimento. Informar o que ainda impede produção.

## Definition of Done

Considerar uma história concluída após revisão das mudanças e especificações associadas, testes aplicáveis em build de produção, evidências de aceite anexadas e registro de riscos residuais. Para interface, incluir capturas mobile e desktop e cenários de teclado e falha. Para mudança de desempenho, anexar comparação com a base. Não marcar cenário não executado como aprovado. A publicação depende de autorização própria.

## Matriz de testes

| Nível | Cobertura | Evidência |
| --- | --- | --- |
| Unidade, Vitest | Canal, acentos, limites, progressão reversível, coordenadas | Casos e erros de configuração |
| Integração | Build sem canal, carga tardia, bloqueio de analytics, foco e desmontagem | Rede, DOM e listeners após remontagem |
| E2E, Playwright | Sem JS, 3D bloqueado, perda de contexto, avanço e retorno, links interceptados | Traço do fluxo e asserções de destino sem envio real |
| Regressão visual | Seis marcos em ambos os sentidos. Validar orientação, fontes ausentes e viewport alterada | Capturas comparáveis, diferenças revisadas |
| Acessibilidade | Teclado, VoiceOver e TalkBack, zoom de 200%, reflow a 320 px, foco não encoberto, contraste, texto alternativo e movimento reduzido | Checklist manual de [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) e auditoria automática |
| Aparelhos reais | Safari iOS, Chrome Android e navegadores internos do Instagram e Facebook em iOS e Android. Tentar abertura externa com e sem app | Modelo, versão de SO e app, data, rota e resultado. Emulação isolada não encerra o teste |
| Resiliência | Rede lenta, troca de aba, dez montagens e descartes, rolagem rápida, GPU limitada | Medir memória após aquecimento, recursos vivos e frames em repouso. Investigar crescimento contínuo |
| Marketing | Recusar, aceitar por finalidade, revogar, bloquear tags e tocar uma vez | Requisições sem dados pessoais, sem duplicação e sem atraso no contato |

## Riscos de lançamento

| Risco | Ação e responsável |
| --- | --- |
| Contatos divergentes | Studio confirma número e e-mail por canal próprio. Desenvolvedor verifica o destino e intercepta a navegação no teste |
| Direitos de uso e confidencialidade | Studio autoriza fotos, marca e fontes. Sem liberação, retirar o material e reavaliar o critério do portfólio |
| Falha do 3D ou incompatibilidade no navegador interno | Desenvolvedor retorna à base estática e mantém alternativa de contato |
| Dependência de terceiros ou custo | Desenvolvedor mede custo real de tráfego e manutenção antes de aceitar provedor ou adicionar serviço |
| Mensuração incorreta | Responsável comercial revisa amostra de contatos e deduplicação antes de otimizar mídia |
