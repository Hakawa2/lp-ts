# Studio Thay Silva · LP

Planejamento da landing page de reformas industriais e comerciais. Esta etapa prepara as especificações e o fluxo de trabalho. O aplicativo ainda não foi implementado.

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
