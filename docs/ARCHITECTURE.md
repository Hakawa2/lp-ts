# Arquitetura proposta

Adotar Vite, HTML semântico, TypeScript estrito e SCSS. Gerar arquivos estáticos. Manter o conteúdo navegável sem hidratação. Decidir hospedagem após testar a prévia de produção.

| Parte | Responsabilidade |
| --- | --- |
| index.html | Conteúdo, links, CTA, âncoras e pôster com proporção reservada |
| src/contact | Validar configuração no build, compor href e mensagem uma única vez |
| src/main.ts | Detectar capacidade, observar visibilidade e coordenar importação dinâmica |
| src/scene | Geometria em metros, câmera, materiais, carregamento e descarte |
| src/motion | Transformar posição de rolagem em progresso normalizado |
| src/analytics | Eventos opcionais sem dependência no caminho do clique |

## Inicialização e recuperação

1. Entregar HTML com o link final já resolvido. Para WhatsApp validar os dígitos com DDI e DDD. Sem número confirmado, apontar para #orcamento com e-mail verificado. Falhar o build de produção se ambos estiverem ausentes.
2. Exibir o pôster primeiro. Respeitar movimento reduzido e economia de dados. Após a primeira pintura, avaliar suporte e proximidade da seção. Evitar importar Three.js no módulo inicial.
3. Expor mount(container), setProgress(p), resize() e dispose(). Manter um agendador de frames. Reaplicar progresso atual antes de trocar o pôster pelo primeiro quadro válido.
4. Ao falhar, restaurar pôster, desfazer fixação, cancelar downloads pendentes e liberar observadores, listeners, texturas, geometrias e renderer. A página continua utilizável.

## Decisões de implementação

Usar WebGL 2 como primeira opção do protótipo. Comparar com versão estática antes de adotar pós-processamento ou WebGPU. Exportar GLB otimizado e carregar somente decodificadores necessários. Manter uma fonte de coordenadas para planta e volumes. Conferir compatibilidade das APIs com o lockfile.

Versionar o lockfile. Não colocar segredos no cliente. Distribuir apenas dist/ com HTML revalidável e recursos versionados em cache longo. Testar URLs de subdiretórios, redirecionamentos e compressão no host escolhido.
