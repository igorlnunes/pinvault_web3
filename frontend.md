# Plano de Ação - Frontend (Interface e Lógica de Cliente)

## Objetivo
Construir a interface do usuário (UI) da plataforma Web3 que interage simultaneamente com a Blockchain, com o IPFS (para arquivos) e com o Supabase (para dados relacionais do usuário).

## Stack Tecnológico
- **Framework:** React via Vite (foco em Single Page Application rápida).
- **Estilização:** Vanilla CSS ou CSS Modules (Glassmorphism e Dark Mode).
- **Integração Web3:** Viem + Wagmi.
- **Armazenamento Descentralizado:** Pinata SDK (Upload direto para o IPFS).
- **Backend / Auth:** Supabase Client.

## Passos para Implementação

### 1. Configuração do Projeto e UI Base
- Inicializar o projeto (`npm create vite@latest frontend -- --template react-ts`).
- Instalar dependências essenciais: Wagmi, Viem, Supabase Client e Pinata SDK.
- Configurar variáveis de ambiente do Frontend: Configurações de RPC, Pinata API Keys e JWT do Supabase.
- Construir os layouts e componentes essenciais (Header, Painel de Controle, Modal de Autenticação/Conexão de Wallet, Área de Upload de Arquivos).
- Adicionar estilos em Vanilla CSS seguindo as diretrizes de design modernas (Dark Mode e Glassmorphism condizentes com apps Web3 de segurança).

### 2. Integração Supabase (Autenticação e Leitura de Dados)
- Inicializar o cliente do Supabase.
- Criar o fluxo de autenticação do usuário e gerenciar o estado global da sessão.
- Construir a dashboard onde o usuário visualiza seus arquivos passados, buscando os dados da base de dados PostgreSQL mantida pelo Supabase.

### 3. Integração Web3 e Carteiras (Wagmi + Viem)
- Configurar o provider do Wagmi para suportar as redes escolhidas (Ethereum Sepolia ou Polygon Amoy).
- Implementar o botão de conexão de carteiras permitindo que o usuário interaja e assine transações.
- Configurar a instância do contrato inteligente no frontend utilizando a ABI e o endereço gerados no deploy da blockchain.

### 4. Fluxo Principal da Aplicação (O Core da PoC)
Criar a função unificada que orquestra todo o depósito seguro de documento:
1. **Upload IPFS:** O usuário seleciona um arquivo na UI. O Frontend envia esse arquivo via Pinata SDK para o IPFS, obtendo o `CID` (Hash de conteúdo) como resposta.
2. **Transação Blockchain:** O Frontend solicita que a carteira do usuário chame o contrato inteligente passando o `CID` para registro on-chain.
3. **Persistência Backend:** Após a transação ser confirmada (obtendo o `transactionHash`), o Frontend salva os metadados (como `filename`, `ipfs_cid` e `transaction_hash`) no Supabase relacionados ao usuário logado.

### 5. Finalização e Tratamento de Erros
- Adicionar feedbacks visuais adequados (Loading states, Toasts de sucesso, Mensagens de erro para falhas de rede ou rejeição de assinatura).
- Garantir a responsividade da interface.
