# Fundamentos e Infraestrutura Meta Ads 🛠️

Para vender no Meta (Facebook, Instagram, WhatsApp), a base técnica deve ser sólida para evitar bloqueios e garantir o rastreamento.

## 1. OBRIGATÓRIOS INICIAIS
- **Perfil do Facebook:** Deve ser real e ativo.
- **Página do Facebook:** Obrigatória para anunciar.
- **Contas Vinculadas:** Conectar WhatsApp Business e Instagram **através da Página** (Painel Profissional > Contas Vinculadas).
  - *Dica de Contingência:* Vincular pela página em vez de diretamente no Gerenciador de Negócios (BM) isola o ecossistema de restrições em cascata.

## 2. GERENCIADOR DE NEGÓCIOS (BM)
- **Informações da Empresa:** Preencher CNPJ (se tiver) e **confirmar o e-mail**. Um e-mail confirmado dá mais confiança ao algoritmo.
- **Verificação de Telefone:** Essencial para evitar erros de publicação no final da campanha.

## 3. CONTA DE ANÚNCIOS
- Configurar fuso horário: **América/São Paulo (GMT-3)**.
- Moeda: **Real Brasileiro (BRL)**.
  - *Cuidado:* Se errar a moeda ou fuso, precisará criar uma nova conta.

## 4. RASTREAMENTO (PIXEL E API)
- **Pixel:** Criar um por negócio/domínio (Fontes de Dados > Conjunto de Dados).
- **Instalação:** 
  - Usar o **ID do Pixel** em plataformas de e-commerce ou cardápios digitais.
  - **API de Conversões (CAPI):** Gerar o Token de Acesso para um rastreamento mais preciso e imune a bloqueios de cookies de navegador.
- **Teste:** Usar a aba "Eventos de Teste" para confirmar se o `PageView`, `AddtoCart` e `Purchase` estão disparando.

## 5. PAGAMENTO E COBRANÇA
- **Pré-pago (Pix/Boleto):** Coloca o saldo antes.
- **Cartão de Crédito:** O Meta cobra em "limites de confiança" (20, 50, 100...).
- *Dica:* O saldo do Pix fica preso à **Conta de Anúncios**, não à BM.
