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

## GitHub

`gh auth status --hostname github.com` informou que não há sessão autenticada. A API pública retornou HTTP 404 para `magatonca/devlite-vscode`. O resultado não distingue um repositório inexistente de um repositório privado ou inacessível. A cópia local está na branch `main`, sem commits nem remoto configurado. A publicação fica pendente da autenticação e da consulta com a conta autorizada. [Checklist](../docs/release-checklist.md)
