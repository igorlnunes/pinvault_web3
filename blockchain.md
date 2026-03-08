# Plano de Ação - Contratos Inteligentes (Blockchain)

## Objetivo
Desenvolver, testar e realizar o deploy do contrato inteligente responsável por registrar de forma imutável e transparente os metadados dos arquivos e a autoria dos mesmos, conectando carteiras aos CIDs do IPFS.

## Stack Tecnológico
- **Linguagem:** Solidity
- **Framework de Desenvolvimento:** Foundry (escolhido pela velocidade e pela possibilidade de escrever testes em Solidity)
- **Rede para PoC:** Polygon Amoy ou Ethereum Sepolia
- **RPC Node:** Alchemy ou Infura

## Passos para Implementação

### 1. Configuração do Ambiente Foundry
- Instalar a suite do Foundry (`forge`).
- Inicializar o projeto (`forge init blockchain`).
- Configurar o arquivo `.env` contendo a `PRIVATE_KEY` da carteira de deploy, `RPC_URL` (da Alchemy/Infura para a testnet escolhida) e as chaves de API do explorador de blocos para a verificação dos contratos.

### 2. Desenvolvimento do Smart Contract (Solidity)
- Criar o contrato inteligente principal (ex: `DocumentVault.sol`).
- Implementar as estruturas de dados necessárias e os mapeamentos para armazenar ou referenciar os arquivos pelo usuário (endereço da carteira).
- Desenvolver a lógica central (ex: função `storeDocument(string memory _ipfsCid)`), focando na otimização de gás. Se os dados não precisarem ser lidos por outros contratos on-chain, considere apenas emiti-los via Eventos.

### 3. Testes Locais com Foundry
- Criar e escrever testes na pasta `test/` (ex: `DocumentVault.t.sol`).
- Validar diferentes cenários (ex: um upload bem-sucedido emitindo o evento esperado).
- Executar os testes (`forge test`) para garantir a corretude da lógica e proteção contra acessos indevidos.

### 4. Deploy
- Adquirir tokens de teste (faucets) da rede escolhida (Sepolia ou Amoy).
- Criar o script de deploy em Solidity (diretório `script/`).
- Executar o comando de deploy via `forge script` especificando a rede destino apontada pelo RPC, ativando a transmissão (`--broadcast`).

### 5. Verificação e Distribuição de Artefatos
- Verificar o código-fonte do contrato no block explorer utilizado (compatível com Etherscan/Polygonscan) durante ou logo após o deploy.
- Exportar a ABI (Application Binary Interface) compilada do contrato.
- Fornecer tanto a ABI quanto o Endereço do Contrato (Contract Address) gerado para a integração com o Frontend.
