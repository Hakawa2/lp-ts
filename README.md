# Studio Thay Silva · LP

Abertura da LP do Studio Thay Silva, com orçamento em HTML, planta e recepção conceitual em Three.js. A entrega 001 inclui destinos básicos de serviços e contato. O restante do MVP está no [PRD](docs/PRD.md).

## Desenvolvimento

1. Use Node 22.12+ e rode `npm ci`.
2. Copie `.env.example` para `.env.local`. Configure `STUDIO_WHATSAPP` com o contato confirmado ou `STUDIO_EMAIL` para usar a seção de contato por e-mail. Para testes isolados use `STUDIO_EMAIL=teste@example.org`. O destino será público no HTML gerado. Sem configuração o build falha.
3. Rode `npm run dev` ou `npm run build` e `npm run preview`. O build verifica os tipos e grava em `dist/`.
4. Rode `npm test` e, após o build, `npx playwright install chromium` e `npm run test:e2e`. Para um Chromium local defina `CHROMIUM_PATH`. As capturas ficam em `test-results/`.

[Prévias e medições da primeira dobra](specs/001-recepcao/results.md)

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
