# Arquitetura proposta

Adotar Vite, HTML semântico, TypeScript estrito e SCSS. Gerar arquivos estáticos. Manter o conteúdo navegável sem hidratação. Decidir hospedagem após testar a prévia de produção.

| Parte | Responsabilidade |
| --- | --- |
| index.html | Conteúdo, links, CTA, âncoras e pôster com proporção reservada |
| src/contact.ts | Validar configuração no build, compor href e mensagem uma única vez |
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

## Escolhas para manutenção individual

| Decisão proposta | Motivo | Quando reavaliar |
| --- | --- | --- |
| Vite e TypeScript sem framework | Uma página, texto entregue no HTML, estado local limitado | React se crescer a complexidade dos fluxos. Next.js se houver rotas e publicação dinâmica que justifiquem servidor |
| CSS e SVG para a base | Evita custo fixo no primeiro quadro | GSAP e ScrollTrigger em módulo tardio se simplificarem a reversão e a câmera comparados ao progresso nativo |
| GLB com Meshopt e KTX2 conforme medição | Reduzir transferência ou memória gráfica | Remover decodificador se o ganho líquido não justificar bytes e tempo de CPU |
| Hospedagem estática em CDN | Custo operacional baixo, sem servidor para encaminhar mensagem | Testar Cloudflare Pages com domínio, cabeçalhos e limites reais antes de escolher |
| Link direto ao WhatsApp | Contato sem conta nem armazenamento do formulário | Considerar backend se surgir necessidade explícita de persistência, integração ou processamento protegido |

## Organização prevista

- index.html e src/styles/hero.scss concentram a abertura. src/contact.ts é a entrada da construção do link, compartilhada com o formulário opcional.
- src/scene/layout.ts define coordenadas. src/scene/index.ts controla renderer, câmera e recursos. src/motion/progress.ts transforma progresso em estado sem depender do DOM.
- src/assets contém versões otimizadas aprovadas. public contém arquivos de distribuição direta. Manter fontes de modelagem e fotos brutas fora da publicação.
- src/analytics cuida da escolha de medição. tests separa casos unitários e de navegador. Registrar evidências em specs por entrega.
- Preferir build estático e medições locais antes de automatizar no CI. Não adicionar serviços pagos para o protótipo.
