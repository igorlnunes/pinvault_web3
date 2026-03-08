# Plano de Ação - Backend Services (BaaS & Banco de Dados)

## Objetivo
Prover infraestrutura escalável, segura e rápida para autenticação de usuários, armazenamento de metadados relacionais e controle de acesso rigoroso utilizando o Supabase.

## Stack Tecnológico
- **BaaS Principal:** Supabase
- **Banco de Dados:** PostgreSQL (gerenciado pelo Supabase)
- **Autenticação:** Supabase Auth
- **Segurança de Dados:** RLS (Row Level Security)

## Passos para Implementação

### 1. Configuração do Projeto Supabase
- Criar uma conta e um novo projeto no Supabase.
- Obter as credenciais chaves do projeto (`SUPABASE_URL` e `SUPABASE_ANON_KEY`) que serão fornecidas ao Frontend.

### 2. Autenticação (Auth)
- Configurar os provedores de autenticação permitidos (ex: Email/Senha, Magic Link).
- Atrelar o registro de usuários na tabela `auth.users` gerida automaticamente pelo Supabase.

### 3. Modelagem de Banco de Dados (PostgreSQL)
- Acessar o SQL Editor do Supabase.
- Criar a tabela para manter o histórico de envios (ex: `documents`):
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key referenciando `auth.users(id)`)
  - `filename` (text, nome original do arquivo)
  - `ipfs_cid` (text, identificador principal no IPFS)
  - `transaction_hash` (text, hash da transação na blockchain confirmando o registro on-chain)
  - `created_at` (timestamp with time zone)

### 4. Implementação de RLS (Row Level Security) - CRÍTICO
- Ativar o RLS na tabela criada: `ALTER TABLE documents ENABLE ROW LEVEL SECURITY;`
- Criar diretrizes (Policies) restritivas visando privacidade dos documentos de cada usuário:
  - **Policy de Insert:** Permitir que o usuário insira documentos apenas se o `auth.uid()` for igual ao `user_id` da nova linha.
  - **Policy de Select:** Permitir que o usuário visualize apenas as linhas onde o seu `auth.uid()` seja igual ao `user_id` da linha.
- Testar a imposição das políticas no painel do Supabase com usuários de teste.

### 5. Configurações Finais
- Verificar se as configurações de segurança, chaves de API e tabelas estão corretas para o uso do cliente React (Frontend).
