# DevLite Studio Theme

[![Versão no Marketplace](https://vsmarketplacebadges.dev/version/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)
[![Instalações no Marketplace](https://vsmarketplacebadges.dev/installs/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)
[![Avaliação no Marketplace](https://vsmarketplacebadges.dev/rating/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme#review-details)
[![Licença MIT](https://img.shields.io/badge/license-MIT-blue)](https://github.com/magatonca/devlite-vscode/blob/main/LICENSE)
[![Validação do GitHub Actions](https://github.com/magatonca/devlite-vscode/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/magatonca/devlite-vscode/actions/workflows/ci.yml)

Designed for Developers. Built for Productivity.

Extensão offline do ecossistema DevLite OS para VS Code. A versão 1.0.0 oferece dois temas de cores e quatro pacotes independentes de ícones, com personalização em português do Brasil e inglês.

- **DevLite Dark** usa superfícies azul-escuras e foco em ciano.
- **DevLite Light** usa superfícies frias claras e cores de sintaxe escuras.
- **DevLite Colorful**, **DevLite Minimal**, **DevLite Neon** e **DevLite Mono** cobrem 443 associações de nomes, extensões e linguagens, além de ícones abertos e fechados para 32 pastas nomeadas.

## Instalação e seleção

1. No VS Code desktop 1.90 ou posterior, abra **Extensões**, pesquise por `@id:magatonca.devlite-studio-theme` e selecione **Instalar**. Também é possível instalar pelo terminal. [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)

   ```sh
   code --install-extension magatonca.devlite-studio-theme
   ```

2. Use **Preferências: Tema de Cores** para escolher Dark ou Light e **Preferências: Tema de Ícones de Arquivo** para escolher um pacote de ícones de forma independente.
3. **DevLite Studio: Abrir personalização** abre a aba central. O ícone DevLite na Activity Bar abre o resumo e dá acesso à aba. Use **DevLite Studio: Abrir seletores nativos** para acessar os atalhos do editor.

O painel inclui **DevLite Product Icons**, seis perfis visuais e uma galeria integrada. Aplique a combinação escolhida no escopo de Usuário ou Área de trabalho e restaure a última alteração no mesmo escopo.

Para instalação offline, baixe o VSIX e o SHA-256 da [release no GitHub](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0) e siga o [guia de instalação](docs/installation.md).

**Escopo da validação.** A integração desktop foi verificada no Linux x86_64. A homologação visual em PT-BR foi parcial. O Orca foi configurado em português, com a homologação completa de acessibilidade ainda sem confirmação. Windows e macOS aguardam validação integral.

## Desenvolvimento local

Com Node.js 24 LTS (22 LTS também é suportado), execute `npm ci` e `npm test`. Após editar as fontes, use `npm run generate:themes` ou `npm run generate:icons`. Pressione **F5** para abrir o Extension Development Host. Abra `examples/devlite-preview.code-workspace` para conferir o editor e o Explorer e `examples/preview/gallery.html` para visualizar a galeria offline.

Use `npm run package` para gerar o VSIX e `npm run test:vsix` para verificar seu conteúdo.

[English](README.md) · [Licença MIT](LICENSE)

[Instalação e desinstalação](docs/installation.md) · [Guia do Studio](docs/studio.md) · [Desenvolvimento](docs/development.md) · [Solução de problemas](docs/troubleshooting.md) · [Integração futura com DevLite OS e DevLite Update](docs/devlite-integration.md)
