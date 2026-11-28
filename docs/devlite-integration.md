# Integração futura com DevLite OS e DevLite Update

Esta proposta descreve como distribuir o DevLite Studio Theme 1.0.0 em instalações do DevLite OS e gerenciar a extensão pelo DevLite Update. A integração depende de aprovação e testes nos respectivos projetos.

| Dado | Valor |
| --- | --- |
| Identificador oficial | `magatonca.devlite-studio-theme` |
| Publisher | DevLite (`magatonca`) |
| Versão inicial aprovada | `1.0.0` |
| VS Code mínimo | Desktop 1.90 |
| Marketplace | [DevLite Studio Theme](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme) |
| Canal offline | [GitHub Release v1.0.0](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0) |

## DevLite OS

- Instale no contexto do usuário, depois que o VS Code estiver disponível. Confirme o executável, o perfil e o diretório de extensões antes de executar. Para uma primeira instalação online, use `code --install-extension magatonca.devlite-studio-theme` e confira o identificador e a versão com `code --list-extensions --show-versions`.
- Para ISO ou instalação offline, obtenha o VSIX e o checksum do release aprovado. Fixe o SHA-256 esperado no manifesto confiável da distribuição, confira o arquivo e instale com o [procedimento offline existente](devlite-os.md). Para reproduzir exatamente a versão aprovada, use o VSIX fixado no lugar da resolução da versão pelo Marketplace.
- Mantenha a aplicação do tema como opção explícita. Em perfil existente, preserve os valores de aparência e permita configurar pelo Studio. Em perfil novo com adesão, os valores sugeridos são `DevLite Dark`, `devlite-colorful` e `devlite-product-icons` para `workbench.colorTheme`, `workbench.iconTheme` e `workbench.productIconTheme`.

## DevLite Update

- Cadastre o ID, publisher, versão aprovada, versão mínima do editor, origem e SHA-256 no catálogo de atualizações. Use apenas origens aprovadas. Valide o hash e o identificador e a versão do manifesto do VSIX antes de instalar. Um checksum publicado ao lado do pacote serve para conferir integridade. A referência confiável da distribuição deve ser mantida separadamente.
- Consulte a versão instalada no mesmo perfil. Pule instalações que já estejam na versão aprovada. Preserve versões mais recentes ou instalações administradas pelo usuário. Mostre o plano e obtenha autorização antes de substituir uma instalação existente. O script offline atual preserva versões diferentes e se destina à instalação inicial. A lógica de atualização deverá tratar a substituição explicitamente.
- Baixe para um caminho temporário, valide e mantenha uma cópia verificável do pacote aprovado anterior para reversão. Após instalar, confira a versão efetiva e informe falhas sem alterar preferências visuais. Reversões devem atuar apenas na instalação sob gestão e preservar alterações externas. O [script existente](../integration/devlite-vscode.py) documenta a reversão da própria instalação inicial.
- Antes de integrar, teste em VM uma instalação nova, reaplicação, atualização autorizada, perfil com versão diferente, VSIX corrompido, ausência de rede e reversão. Registre o sistema, o VS Code e o canal usado, e confirme a preservação das preferências em perfil preexistente.
