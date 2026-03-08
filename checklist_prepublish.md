Checklist de Segurança Pré-Publish

    [ ] Configure o arquivo .gitignore desde o dia zero: Antes mesmo do primeiro git add, garanta que o .gitignore está configurado. Ele deve bloquear pastas de dependências (como node_modules), pastas de build/distribuição, e arquivos temporários do sistema operacional ou da sua IDE.

    [ ] Isole variáveis de ambiente (.env): O arquivo .env nunca deve ir para o repositório. Certifique-se de que ele está listado no .gitignore.

    [ ] Crie um .env.example: Para que outros desenvolvedores (ou você mesmo no futuro) saibam quais variáveis o projeto precisa, crie um arquivo .env.example com as chaves vazias ou valores fictícios (ex: API_KEY=sua_chave_aqui).

    [ ] Cace senhas e chaves "hardcoded" (chumbadas no código): Revise seus arquivos em busca de credenciais inseridas diretamente no código. Fique atento a:

        Chaves de APIs externas (como chaves do Google Gemini ou de serviços de nuvem).

        Strings de conexão de banco de dados.

        Chaves privadas e seed phrases (especialmente crítico se estiver lidando com carteiras ou contratos inteligentes em Solidity).

    [ ] Verifique seus arquivos de infraestrutura: Se estiver orquestrando o ambiente com contêineres, dê uma olhada no seu docker-compose.yml e nos seus Dockerfiles. É comum esquecer senhas de root de bancos de dados como variáveis de ambiente expostas nesses arquivos.

    [ ] Revise o histórico do Git (Cuidado com o passado): O Git guarda um histórico completo. Se você comitou uma senha lá no início do projeto e só apagou no commit atual, a senha ainda está visível no histórico. Se isso aconteceu, você precisará reescrever o histórico usando ferramentas como o BFG Repo-Cleaner ou git filter-repo antes de subir para o GitHub.

    [ ] Faça o "Code Review" de si mesmo: Antes de rodar o comando final, use git diff --cached no terminal ou a interface visual da sua IDE para ler rapidamente cada linha de código que está "staged" (pronta para o commit). É a última linha de defesa.