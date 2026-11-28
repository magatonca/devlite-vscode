# Relatório das fases 0 e 1

**DevLite Studio Theme 0.1.0** · 27 de novembro de 2026

## Diagnóstico

O projeto está em `/home/magaton/DevLite-Studio-Theme`, em DevLite OS 1.0 com base Ubuntu 24.04.5 LTS, x86_64. A coleta indicou 2,4 GiB de RAM disponível de 5,6 GiB e 89 GiB livres em disco. Node.js 26.13.1, npm 11.20.0 e Git 2.43.0 estavam disponíveis. O Git não reconheceu a árvore porque a pasta .git fornecida estava vazia e protegida neste ambiente. O VS Code 1.148.0 foi identificado nos arquivos do Snap. O launcher falhou no confinamento. O TypeScript global era 7.0.2 e o VSCE global não estava disponível. Confira [o diagnóstico completo](../docs/diagnostico.md).

## Decisões arquiteturais

O VS Code carrega as contribuições declarativas e ativa o código TypeScript ao executar o comando. A compilação usa tipos da versão mínima 1.90.0. A personalização preliminar delega a escolha aos seletores nativos. Os SVGs são originais e locais. A configuração de depuração pertence ao projeto. A execução dispensa serviços externos, telemetria própria e dependências npm de runtime.

## Arquivos

- Raiz: `package.json`, `package-lock.json`, `tsconfig.json`, `package.nls.json`, `package.nls.pt-br.json`, `.gitignore`, `.vscodeignore`, `README.md`, `README.pt-BR.md`, `CHANGELOG.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `SECURITY.md`, `CONTRIBUTING.md`.
- Código e traduções: `src/extension.ts`, `src/commands/openCustomization.ts`, `l10n/bundle.l10n.pt-br.json`.
- Recursos: `themes/devlite-dark-color-theme.json`, `icon-themes/devlite-colorful-icon-theme.json` e `icons/source/{file,folder,folder-open,code,data}.svg`.
- Desenvolvimento: `.vscode/launch.json`, `.vscode/tasks.json`, `tests/extension.test.cjs`.
- Documentação: `docs/{diagnostico,arquitetura,especificacao,roadmap,identidade-visual,seguranca,licenciamento}.md` e este relatório.
- Diretórios reservados com `.gitkeep`: `src/webview`, `src/profiles`, `src/utils`, `icons/generated`, `product-icons`, `assets/screenshots`, `scripts`, `.github/workflows`.
- Saídas locais ignoradas: `out/`, `node_modules/`, `.npm-cache/` e `artifacts/devlite-studio-theme-0.1.0.vsix`.

O projeto partiu de um diretório sem arquivos de produto. Nenhum arquivo de produto preexistente foi modificado. O manifesto criado nesta entrega foi ajustado durante a validação.

## Dependências instaladas e comandos

Dependências diretas de desenvolvimento instaladas no projeto: TypeScript 5.9.3, @types/vscode 1.90.0 e @vscode/vsce 3.6.2. A instalação informou 304 pacotes ao incluir as dependências transitivas e três vulnerabilidades moderadas no conjunto instalado. Nenhuma ferramenta foi instalada globalmente.

- Diagnóstico com `pwd`, `cat /etc/os-release`, `uname -m`, `free -h`, `df -h .`, verificações de versões, `git status --short` e `git rev-parse --is-inside-work-tree`.
- Instalação com `npm install --cache .npm-cache --fetch-retries=0`, com nova tentativa após a falha de DNS e autorização de acesso ao registro. Versões locais conferidas com `npm ls --depth=0` e `vsce --version`.
- Verificação com `npm run compile`, `npm test`, `node --test --test-isolation=none tests/extension.test.cjs`, `vsce ls --no-dependencies`, `npm run package` e `unzip -t artifacts/devlite-studio-theme-0.1.0.vsix`.

## Resultados e problemas

- **Compilação** passou com TypeScript 5.9.3. A compilação foi repetida no empacotamento.
- **Testes** passaram em quatro casos. Eles cobrem sintaxe dos JSON, entradas do manifesto, localização, referências a SVG e comportamento do comando com API simulada. Os dois IDs dos seletores também foram encontrados nos arquivos do VS Code instalado.
- **VSIX** empacotado localmente com 22 entradas. O teste de integridade ZIP passou. A primeira execução do VSCE não encontrou o ponto de entrada com a coleta padrão de dependências. A execução com `--no-dependencies` incluiu o ponto de entrada e os recursos esperados.
- **Validação visual** ficou pendente. O Snap recusou iniciar neste ambiente. A interação real e a versão mínima 1.90.0 ainda precisam de verificação em um Extension Development Host.
- **Riscos** incluem os avisos de dependências de desenvolvimento do instalador, a compatibilidade ainda verificada apenas por tipos na versão mínima e a falta de revisão visual de contraste e foco. O VSIX não inclui essas dependências de desenvolvimento.

## Como testar

1. Abra a pasta em VS Code desktop 1.90 ou posterior. Com Node.js 20 ou posterior, execute `npm ci` e `npm test`.
2. Pressione **F5** para iniciar o Extension Development Host. Abra a paleta e execute **DevLite Studio: Abrir personalização** ou **DevLite Studio: Open Customization**.
3. Confira o cancelamento e os dois seletores. No seletor de cores, escolha **DevLite Dark**. No de ícones, escolha **DevLite Colorful**. Confira arquivos JS, TS, JSON, YAML e as pastas abertas e fechadas.
4. Para testar a distribuição, instale o VSIX por **Instalar do VSIX...** em um perfil separado e repita as verificações. Use uma sessão em português do Brasil e outra em inglês para conferir a localização.

## Próxima fase

Após autorização explícita, iniciar a Fase 2 com a validação visual do DevLite Dark, medir o contraste dos estados de interação e usar essa matriz para concluir Dark e Light. O [roadmap consolidado](../docs/roadmap.md) também inclui a biblioteca SVG e os quatro pacotes de ícones na Fase 2.
