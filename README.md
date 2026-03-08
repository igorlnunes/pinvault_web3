# Cofre de Documentos Descentralizado (Decentralized Document Vault)

## Demonstração

![Demonstração do Cofre de Documentos Descentralizado](docvault_demonstracao.gif)

## Sobre o Projeto

O **Cofre de Documentos Descentralizado** (IPFS Manager) é uma aplicação web de gerenciamento de arquivos voltada para a privacidade, que utiliza tecnologias Web3 para garantir imutabilidade e prova de autoria a documentos sensíveis.

O fluxo principal do projeto funciona da seguinte forma:
1. O usuário (com login seguro via Supabase) faz o upload de um documento.
2. O front-end envia o arquivo para a rede descentralizada **IPFS (InterPlanetary File System)**.
3. O CID (obrigatório do IPFS) retornado é registrado em um **Contrato Inteligente (Smart Contract)** na blockchain. Isso serve como um "carimbo de tempo" ou prova de existência, atestando que o usuário tinha posse daquele arquivo exato na data registrada.
4. Os metadados não sensíveis (nome, tags, link IPFS e transaction hash) ficam salvos e estruturados no **Supabase** (banco de dados PostgreSQL), onde são protegidos por Row Level Security (RLS) para que garantam que somente o proprietário do arquivo consiga ter acesso a eles ou compartilhar com outros.

## Stacks Utilizadas

### Frontend
- **React 19 & Vite**: Framework super rápido para Single Page Applications usando arquiteturas modernas.
- **TypeScript**: Permite a detecção de erros prévia ao runtime com tipagem estrita de códigos.
- **Wagmi & Viem**: As bibliotecas mais eficientes para interagir com a blockchain no React, conectar provedores e assinar transações.
- **TanStack React Query**: Controle e manuseio de estados assíncronos das interações API ou contratos Web3.
- **Supabase JS Client**: Para persistência de dados de metadados, estrutura de pastas e autenticação tradicional/social.

### Blockchain (Contratos Inteligentes)
- **Solidity**: Principal linguagem para a escrita da lógica de verificação de timestamp no contrato inteligente.
- **Foundry**: Um toolkit blazing fast feito em Rust gerenciar compilações, testes, infraestrutura do contrato inteligente.
- **Integração Testnet**: A arquitetura suporta simulação tanto no *Ethereum Sepolia* como *Polygon Amoy*.

### Backend Services (BaaS e Storage)
- **Supabase (PostgreSQL & Auth)**: Funciona como banco autônomo. Implementa Restrições RLS, garantindo que usuários logados só visualizem os próprios arquivos carregados na plataforma e Auth System sem complexidade própria.
- **IPFS**: Tecnologia de upload peer-to-peer garantindo descentralização dos dados. Os arquivos no IPFS não podem ser corrompidos ou apagados no link original.

---

## Como Instalar e Rodar

### Pré-requisitos
- **[Node.js](https://nodejs.org/)** na versão LTS (recomendável 18+) e NPM para instalar as dependências de Frontend.
- **[Foundry](https://book.getfoundry.sh/getting-started/installation)** (opcional) caso queira rodar, alterar ou fazer novos deploys dos smart contracts presentes na pasta `blockchain`.
- Uma carteira criptográfica suportada por EVM, como a extensão de navegador **MetaMask** e tokens de teste correspondentes à testnet escolhida (Ethereum Sepolia, Polygon Amoy) via Faucet.

### 1. Preparando os Contratos Inteligentes Blockchain (Opcional)

Se preferir não usar os endereços de contato em testnet que já vem pré-configurados pela equipe, você precisará inicializar as variáveis para subir seu contrato na blockchain:

```bash
# Na rota raiz: configure o .env
cp .env.example .env
```
Edite o arquivo `.env` recém-criado definindo as RPC URLs (ex: Alchemy) e chaves privadas requeridas do Foundry.

```bash
# Entre na pasta e instale os módulos 
cd blockchain
forge install

# Faça o buid dos contratos
forge build

# Deploy 
# Você deve editar e executar seus scripts na pasta `script/`
forge script script/Deploy.s.sol --rpc-url sepolia --broadcast
```

### 2. Configurando e Rodando o Frontend

O coração visual da aplicação está contido na pasta `frontend`.

```bash
cd frontend

# Copiar arquivo de chaves públicas do Supabase e do Smart Contract final
cp .env.example .env.local
```
Abra `.env.local` e certifique-se de configurar as corretas chaves de API obtidas no seu [projetos próprio do Supabase](https://database.new) (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). Crie as tabelas seguindo a instrução em `backend.md`.

Instale as bibliotecas JavaScript e execute o Vite Dev Server:

```bash
npm install
npm run dev
```

Abra `http://localhost:5173` no seu navegador de internet para testar o aplicativo em tempo real via terminal conectado localmente.
