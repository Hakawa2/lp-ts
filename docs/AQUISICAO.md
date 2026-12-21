# Aquisição, contato e privacidade

## Descoberta

**Obrigatório para 004.** Configurar idioma pt-BR, título “Reformas industriais e comerciais em Campinas | Studio Thay Silva”, descrição “Conheça a participação do Studio Thay Silva na reforma de um refeitório industrial e solicite uma cotação de reforma, marmoraria ou marcenaria.” Manter serviços legíveis fora do canvas e usar títulos semânticos. Descrever o que está visível nas fotos. Exemplo para a imagem de distribuição “Dois balcões de distribuição com corredor central no refeitório industrial”.

Publicar canonical absoluto sem UTMs, sitemap com URLs públicas, robots.txt, metadados Open Graph e imagem licenciada. Bloquear indexação da prévia e revisar a remoção dessa restrição em produção. Usar Organization em JSON-LD com dados verificados. Avaliar LocalBusiness se o enquadramento e os dados públicos forem adequados. Conferir consistência com o Perfil da Empresa. Verificar propriedade e inspecionar a URL no Search Console após publicação autorizada. Não criar páginas de cidades sem cobertura comprovada.

## Contato e atribuição

- Anúncios levam à abertura. Carta e fornecedores podem apontar para #empresas. Usar #portfolio para compartilhar o caso sem reproduzir a cena. Respeitar âncoras na inicialização e na volta do WhatsApp.
- Gerar link direto com número internacional confirmado e texto genérico editável. Evitar anexar nome, detalhes da obra ou parâmetros de marketing ao link inicial. Não abrir pop-up automático. Disponibilizar e-mail copiável para falha de navegação externa.
- No formulário opcional, omitir campos em branco, explicar a transferência ao WhatsApp e permitir revisar, editar ou copiar o conteúdo antes de sair. Não gravar rascunhos nem capturar valores de formulário em telemetria. Se houver dados pessoais, preferir copiar para colar na conversa, sem inseri-los na URL. Nunca solicitar segredos ou arquivos confidenciais.
- Propor UTMs padronizadas para origem, meio, campanha e criativo. Usar valores de catálogo. Descartar valores livres ou suspeitos. Sem mecanismo de atribuição confiável, classificar como desconhecida. Não associar um contato a um anúncio por mera proximidade de horário.

## Eventos propostos

| Evento | Momento | Campos permitidos | Uso |
| --- | --- | --- | --- |
| quote_click | Ativação do link, uma vez por ação | posição, canal, variante | Diagnosticar caminhos até contato |
| supplier_click | Abertura do contato corporativo | posição, canal | Separar cadastro de orçamento |
| story_step | Primeira chegada a cada ato por visita | ato, variante | Localizar interrupções |
| story_skip | Ativação do salto | ato, variante | Medir preferência pela navegação direta |
| scroll_depth | Primeiro cruzamento de 25, 50, 75 ou 100% do conteúdo após a cena | faixa | Evitar atribuir o comprimento da animação à leitura |
| portfolio_open | Abertura explícita de detalhe, se implementada | identificador editorial da vista | Comparar interesse por ambiente |

**Sugestão.** Começar com apuração comercial manual. Se autorizados, usar GA4 para comportamento e Meta Pixel apenas para eventos de campanha aprovados. Não enviar o mesmo clique por listener e gerenciador de tags. Evitar conversão Lead automática no clique. Validar se medições automáticas capturam URLs completas, parâmetros de mensagem ou campos. Desativar essas capturas antes da ativação.

## Privacidade por padrão

Adotar como decisão de produto o bloqueio prévio de tags opcionais por finalidade até escolha afirmativa. Oferecer “Aceitar”, “Recusar” e “Configurar” com acesso equivalente e permitir revisão no rodapé. Falha no mecanismo mantém tags desligadas e contato disponível. Não disparar retroativamente eventos anteriores à escolha. Ao revogar, impedir novas coletas opcionais e tratar identificadores conforme política validada.

Antes de ativar, o responsável deve revisar finalidade, base legal, operadores, retenção, compartilhamentos, transferências, canal para direitos e aviso de privacidade. Mapear também logs, URLs de saída e a abertura de aplicativo externo. Referência para revisão [Guia da ANPD sobre cookies e proteção de dados](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf). A proposta técnica não comprova conformidade jurídica.
