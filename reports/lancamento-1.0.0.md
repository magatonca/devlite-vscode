# Lançamento do DevLite Studio Theme 1.0.0

**28 de novembro de 2026**

O responsável pelo projeto aprovou o encerramento da homologação e a geração da versão definitiva, com as limitações conhecidas. A decisão autoriza a publicação no GitHub em `magatonca/devlite-vscode`. Os resultados parciais continuam registrados como parciais.

| Área | Evidência |
| --- | --- |
| Linux x86_64 | Integração real validada na RC.2 com VS Code portátil 1.90.0 e 1.148.0. |
| PT-BR | Homologação visual parcial em ambiente real pelo responsável. |
| Leitor de tela | O responsável informou que o Orca foi configurado em português. A homologação completa de acessibilidade continua sem confirmação. |
| Windows e macOS | Validação integral ainda pendente. |

O pacote preserva os recursos e o código em execução da RC.2. Na comparação dos VSIX, as diferenças ficaram restritas a metadados e documentação. O escopo inclui os dois temas, quatro pacotes de ícones de arquivo, 443 associações, 32 pastas personalizadas, 35 silhuetas Colorful, 19 Product Icons e seis perfis. [Evidências da RC.2](finalizacao.md)

## Verificação local

Compilação TypeScript, suítes automatizadas existentes, teste de conteúdo do VSIX e dois testes Python do instalador passaram. O registro npm retornou zero alertas na auditoria de produção e na auditoria completa. O ZIP, o inventário e o SHA-256 foram conferidos.

- **VSIX** `devlite-studio-theme-1.0.0.vsix` · 550.142 bytes · 1.113 entradas.
- **SHA-256** `51133835049289376b870659d029aef84f0790b06a9ce84bd5b901a5eb2ade25`.

[VSIX](../artifacts/devlite-studio-theme-1.0.0.vsix) · [SHA-256](../artifacts/devlite-studio-theme-1.0.0.vsix.sha256) · [Inventário](../artifacts/devlite-studio-theme-1.0.0.vsix.inventory.json) · [Notas da versão](../docs/release-notes-1.0.0.md)

## Publicação no GitHub

O CLI confirmou a conta `magatonca`. A consulta autenticada não encontrou o repositório, que foi criado como público. O código-fonte foi enviado à branch `main`, e a tag anotada `v1.0.0` aponta para `b29e81a5503e4ee3e53892bf7e903248650e6b14`. Os tópicos configurados são `devlite`, `icon-theme`, `vscode`, `vscode-extension` e `vscode-theme`. [Repositório público](https://github.com/magatonca/devlite-vscode) · [Release v1.0.0](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0)

A varredura de 1.235 arquivos elegíveis verificou nomes sensíveis e padrões de chaves privadas, tokens GitHub e npm, chaves AWS e credenciais em URLs, sem ocorrências. A release foi publicada como versão estável com notas, VSIX, SHA-256 e inventário. Baixei os três anexos sem autenticação, comparei seus bytes com os arquivos locais e conferi o SHA-256 do VSIX baixado. [Downloads da release](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0)

## GitHub Actions

O empacotamento no ref `v1.0.0` passou. Disparei esse workflow manualmente porque o push atômico inicial não registrou a execução automática de empacotamento. [Build release artifact](https://github.com/magatonca/devlite-vscode/actions/runs/46141984294)

A primeira validação passou em Linux e macOS com Node.js 22 e 24 e na auditoria e verificação da fonte. As duas variantes Windows falharam ao comparar os arquivos gerados. O commit `b8c6b42` padronizou finais de linha LF no checkout com `.gitattributes`. A tag, o código da extensão e os anexos permaneceram intactos. [Validação inicial](https://github.com/magatonca/devlite-vscode/actions/runs/46141939825)

A validação após a correção passou em **9 de 9 jobs**. Linux, Windows e macOS passaram com Node.js 22 e 24. Também passaram a auditoria e a verificação da fonte WOFF, além da integração Electron no Linux com VS Code 1.90.0 e estável. O workflow disparado pelo push da correção também passou. [Validação completa](https://github.com/magatonca/devlite-vscode/actions/runs/46142060617) · [Validação do push](https://github.com/magatonca/devlite-vscode/actions/runs/46142060377)

A matriz Windows e macOS confirma build, testes automatizados e empacotamento. A integração desktop nesses dois sistemas, a homologação completa em PT-BR e os testes com leitor de tela real continuam pendentes. A integração com DevLite OS segue planejada.

## Encerramento no Visual Studio Marketplace

A publicação aprovada pelo responsável foi confirmada na [listagem pública](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme). O publisher exibido é **DevLite**, com ID `magatonca`. Em uma instância portátil isolada do VS Code 1.148.0 no Linux x86_64, executei `code --install-extension magatonca.devlite-studio-theme` e confirmei `magatonca.devlite-studio-theme@1.0.0` na lista de extensões instaladas.

Por decisão do responsável, homologação com leitor de tela deixou de ser requisito de lançamento. A configuração do Orca em português permanece registrada e a homologação completa com leitor de tela continua sem confirmação. Os recursos de acessibilidade existentes foram preservados. As limitações de validação em Windows, macOS e PT-BR continuam documentadas.

Os READMEs receberam badges de versão, instalações, avaliações, licença MIT e GitHub Actions. Os badges do Marketplace usam o VSMarketplaceBadges, com respostas SVG verificadas. O endereço oficial foi adicionado à descrição e ao campo de site do repositório.

O desenvolvimento da versão 1.0.0 está encerrado. Esta atualização preserva o código da extensão, o VSIX e a tag `v1.0.0`. [Integração futura com DevLite OS e DevLite Update](../docs/devlite-integration.md)
