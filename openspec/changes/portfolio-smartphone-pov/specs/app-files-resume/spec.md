# Capacidade: app-files-resume (Files e Notes)

## ADDED Requirements

### Requirement: Tela Browse
O app Files SHALL abrir na tela Browse, com busca, a seção "Locations" e a seção "Tags", em inglês.

#### Scenario: Abrir o Files
- **WHEN** o visitante abre o app Files
- **THEN** a tela Browse exibe os locais Cloud Drive, On My Phone, Shared Drive e Recently Deleted

#### Scenario: Busca de locais
- **WHEN** o visitante digita na busca da tela Browse
- **THEN** somente os locais cujo nome contém o texto são exibidos
- **AND** sem resultados, a mensagem "No locations found" é exibida

### Requirement: Listagem única de arquivos
Todos os locais SHALL abrir a mesma listagem de arquivos, que exibe `resume.pdf`, `wifi_password.txt` e `do_not_open.txt`, cada um com ícone, nome, data e tamanho.

#### Scenario: Abrir qualquer local
- **WHEN** o visitante abre qualquer um dos locais
- **THEN** a listagem exibe os mesmos três arquivos
- **AND** o título da listagem é o nome do local aberto

#### Scenario: Busca de arquivos
- **WHEN** o visitante digita na busca da listagem
- **THEN** somente os arquivos cujo nome contém o texto são exibidos
- **AND** sem resultados, a mensagem "No files found" é exibida

### Requirement: Download e abertura do currículo
Ao abrir `resume.pdf`, o sistema SHALL baixar o arquivo e abri-lo em uma nova aba.

#### Scenario: Abrir o currículo
- **WHEN** o visitante toca em `resume.pdf`
- **THEN** o download de `resume.pdf` é iniciado
- **AND** o PDF é aberto em uma nova aba do navegador

#### Scenario: Caminho curto
- **WHEN** o visitante está na tela inicial
- **THEN** o currículo é alcançado em até três toques: Files, um local e `resume.pdf`

### Requirement: Arquivos de texto abrem no Notes
Ao abrir um arquivo `.txt`, o sistema SHALL redirecionar para o app Notes com a animação de deslizar, exibindo o texto do arquivo em inglês.

#### Scenario: Abrir wifi_password.txt
- **WHEN** o visitante toca em `wifi_password.txt`
- **THEN** o Notes abre exibindo o texto `mylittledogsozzyandfred`

#### Scenario: Abrir do_not_open.txt
- **WHEN** o visitante toca em `do_not_open.txt`
- **THEN** o Notes abre exibindo "Hi! Since you opened it, now you have to follow me on LinkedIn:" e o link do LinkedIn do autor
- **AND** o link abre em uma nova aba com `rel="noopener noreferrer"`

#### Scenario: Voltar ao Files
- **WHEN** o visitante aciona "Files", "Done" ou o gesto de voltar no Notes
- **THEN** a listagem de arquivos é exibida novamente

### Requirement: Conteúdo em inglês
Todo o texto visível do app Files e do app Notes, incluindo nomes de arquivos e conteúdo das notas, SHALL estar em inglês.

#### Scenario: Revisão de textos
- **WHEN** o conteúdo do Files ou do Notes é revisado
- **THEN** não há texto visível em outro idioma

### Requirement: Identidade visual própria
Os nomes dos locais e dos apps SHALL ser genéricos ou próprios, sem usar nomes de marcas de terceiros.

#### Scenario: Nomes dos locais
- **WHEN** a tela Browse é exibida
- **THEN** os nomes dos locais não usam marcas registradas de terceiros
