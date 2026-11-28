# Arquitetura

A extensão é independente do DevLite OS. O manifesto declara temas e ícones carregados pelo VS Code como dados locais. A entrada TypeScript registra o comando ao ser ativada sob demanda. O comando principal foca a Webview e um comando separado abre os seletores nativos.

- `src/commands/` contém o comando. `src/webview/` implementa o provedor e valida mensagens. `src/profiles/` mantém o catálogo de perfis e as transações de preferências. `media/` contém os recursos locais e os dados de galeria compartilhados.
- `themes/source/` contém as paletas e os mapeamentos compartilhados. `themes/generated/` contém os dois JSONs determinísticos usados pelo VS Code. `icon-themes/` mapeia arquivos e pastas para os SVGs de `icons/generated/`.
- `icons/source/` contém motivos, estilos e catálogo de associações. `icons/generated/` contém as variantes claras e escuras dos quatro pacotes. `product-icons/` contém a geometria fonte, o descritor e a fonte WOFF.
- `package.nls*.json` localiza contribuições. `l10n/` traduz mensagens em execução, com inglês como texto padrão.
- `.vscode/` define o host de depuração. `tests/` contém verificações automatizadas. `scripts/generate-themes.mjs` gera os dois temas. `scripts/generate-icons.mjs` gera SVGs, descritores e dados da galeria. Ambos funcionam com Node.js, sem dependências adicionais. `assets/screenshots/` e `.github/workflows/` ficam reservados para fases posteriores.
- O compilador grava em `out/`. O VSCE empacota o runtime e os recursos declarativos em `artifacts/`.

O mínimo declarado é VS Code desktop 1.90.0. Os tipos são fixados nessa versão para limitar as APIs usadas na compilação. [Manifesto de extensões](https://code.visualstudio.com/api/references/extension-manifest)
