Cofre de Documentos Descentralizado (IPFS Manager)

Uma interface de gerenciamento de arquivos voltada para privacidade. O usuário faz o upload de documentos sensíveis, que são armazenados de forma descentralizada, garantindo a prova de autoria.

    Web3: O front-end faz o upload do arquivo para a rede IPFS (InterPlanetary File System) e, em seguida, registra o hash gerado em um contrato inteligente para criar um "carimbo de tempo" provando que o arquivo existia naquela data.

    Requisições de API: Uso de uma API de OCR (Optical Character Recognition) para extrair e indexar o texto de imagens e PDFs antes do upload, ou uma API de antivírus/malware para escanear os arquivos.

    Supabase: Armazenamento dos metadados dos arquivos (nome original, tags, data de criação), estruturação virtual de pastas e gerenciamento de compartilhamento de links entre usuários cadastrados na plataforma.