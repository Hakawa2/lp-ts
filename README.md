# Studio Thay Silva · LP

Abertura da LP do Studio Thay Silva, com orçamento em HTML, planta e recepção conceitual em Three.js. A entrega 001 inclui destinos básicos de serviços e contato. O restante do MVP está no [PRD](docs/PRD.md).

## Desenvolvimento

1. Use Node 22.12+ e rode `npm ci`.
2. Copie `.env.example` para `.env.local`. Configure `STUDIO_WHATSAPP` com o contato confirmado ou `STUDIO_EMAIL` para usar a seção de contato por e-mail. Para testes isolados use `STUDIO_EMAIL=teste@example.org`. O destino será público no HTML gerado. Sem configuração o build falha.
3. Rode `npm run dev` ou `npm run build` e `npm run preview`. O build verifica os tipos e grava em `dist/`.
4. Rode `npm test` e, após o build, `npx playwright install chromium` e `npm run test:e2e`. Para um Chromium local defina `CHROMIUM_PATH`. As capturas ficam em `test-results/`.

[Prévias e medições da primeira dobra](specs/001-recepcao/results.md)

## Publicação da prévia no GitHub Pages

1. Em **Settings → Secrets and variables → Actions → Variables**, crie a variável de repositório `STUDIO_EMAIL` com o e-mail público de atendimento. Quando o WhatsApp for confirmado, configure `STUDIO_WHATSAPP` com 55, DDD e número, apenas dígitos. Ele tem prioridade. O build exige pelo menos um dos canais válidos.
2. Em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
   Se aparecerem duas publicações para o mesmo merge (a da LP e `pages build and deployment` com Jekyll), confira [a origem do Pages](https://github.com/Hakawa2/lp-ts/settings/pages). A opção `Deploy from a branch` pode sobrescrever o conteúdo de `dist/` com arquivos de desenvolvimento. Selecione `GitHub Actions` e mantenha o workflow existente. Confira no próximo merge que só ele publicou.
3. Cada push na `main`, inclusive um merge, executa os testes unitários, a verificação de tipos e o build. Só o conteúdo de `dist/` segue para o Pages. Para repetir, abra **Actions → Publicar LP no GitHub Pages → Run workflow** na `main`. Repita também após alterar variáveis sem fazer um commit.

A [prévia](https://hakawa2.github.io/lp-ts/) é pública. Durante a validação, o workflow adiciona `noindex,nofollow` ao HTML. Mantenha esse bloqueio na prévia. A Cloudflare publica o build original de Vite sem a alteração do GitHub Pages. A branch `gh-pages` contém o build manual anterior e deixa de ser usada quando a origem mudar.

## Documentos

[Produto](docs/PRD.md) · [Arquitetura](docs/ARCHITECTURE.md) · [Design](docs/DESIGN.md) · [Movimento](docs/MOTION.md) · [Desempenho](docs/PERFORMANCE.md) · [Aquisição e privacidade](docs/AQUISICAO.md) · [Backlog e aceite](docs/TASKS.md)

## Retomar no VS Code com Codex

Abrir a raiz e consultar [AGENTS.md](AGENTS.md) e a [constituição](.specify/memory/constitution.md). O [Spec Kit](https://github.com/github/spec-kit/tree/v1.5.1) foi inicializado com integração Codex em modo skills e scripts Python. Os arquivos já estão versionados. Evitar reinicializar sobre o projeto.

Para selecionar a entrega 001 em uma cópia nova, executar uma vez na raiz com Python 3.11+ e Git. O comando grava o ponteiro local ignorado pelo Git e valida [especificação](specs/001-recepcao/spec.md), [plano](specs/001-recepcao/plan.md) e [tarefas](specs/001-recepcao/tasks.md).

**Bash**
```bash
SPECIFY_FEATURE_DIRECTORY=specs/001-recepcao python3 .specify/scripts/python/check_prerequisites.py --json --require-spec --require-tasks --include-tasks
```

**PowerShell**
```powershell
$env:SPECIFY_FEATURE_DIRECTORY = "specs/001-recepcao"
python .specify/scripts/python/check_prerequisites.py --json --require-spec --require-tasks --include-tasks
Remove-Item Env:SPECIFY_FEATURE_DIRECTORY
```

Garantir que o terminal usado pelo Codex também reconhece python3 ou usar python equivalente nos comandos gerados. Para trabalhar em outra entrega, selecionar o diretório correspondente.

No Codex, pedir **$speckit-analyze** para revisar consistência antes de **$speckit-implement**. Não recriar a especificação 001 para dar continuidade ao trabalho. Para uma funcionalidade nova usar **$speckit-specify**, **$speckit-clarify** quando necessário, **$speckit-plan** e **$speckit-tasks**.

Para manutenção opcional da CLI usar `uv tool install specify-cli==1.5.1`. Preservar a [licença](.specify/LICENSE) do kit e revisar diferenças ao atualizar.

## Indexação do domínio oficial

1. Vincule o Worker ao domínio studiothaysilva.com.br após a ativação do DNS. Redirecione www para o endereço sem www na Cloudflare, preservando caminho e parâmetros.
2. Confira HTTP 200 em /, /robots.txt, /sitemap.xml e /obras/distribuicao.webp. Verifique no HTML e nos cabeçalhos se há noindex, inclusive em X-Robots-Tag. O canonical deve ser https://studiothaysilva.com.br/.
3. No Google Search Console, verifique a propriedade do domínio pelo TXT fornecido pelo Google. Envie https://studiothaysilva.com.br/sitemap.xml e teste a URL publicada antes de solicitar indexação.
4. Confira se o Perfil da Empresa aponta para o domínio oficial, com os serviços e as áreas atendidas. Acompanhe consultas, impressões e cliques de Campinas e Sousas no Search Console.
