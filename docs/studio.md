# DevLite Customization Studio

Abra **DevLite Studio: Abrir personalização**, ou abra o resumo na Activity Bar e clique em **Abrir DevLite Studio**. O painel abre como aba central e reutiliza a instância aberta. O comando **DevLite Studio: Abrir seletores nativos** mantém o acesso rápido às opções anteriores do editor.

## Seleção e escopo

Escolha temas de cores, ícones de arquivo e ícones da interface de forma independente. Os cartões de perfis propõem uma combinação editável. A prévia inclui o editor, Explorer, terminal, SVGs de arquivos e pastas e glifos DevLite de interface. A área de configurações atuais permanece separada da proposta. Em ambientes com detecção automática de tema, o painel mostra a preferência de cor associada ao esquema ativo. O VS Code pode continuar aplicando o esquema do sistema ao escolher a preferência manual.

**Aplicar seleção** grava apenas as escolhas preenchidas. **Usuário** escreve no escopo global do VS Code e **Área de trabalho** escreve no escopo do workspace, quando existe. A configuração efetiva pode ser influenciada por um escopo de maior precedência. O Studio usa apenas `workbench.colorTheme`, `workbench.iconTheme` e `workbench.productIconTheme`.

**Restaurar última alteração** recupera os valores explícitos que existiam antes da última operação do Studio no escopo selecionado. Ausência de valor volta a herdar a configuração. Valores com edição externa são preservados e contabilizados na mensagem. **Remover substituições visuais** pede confirmação e limpa os três valores explícitos daquele escopo. Valores de outros escopos e os padrões do VS Code continuam sendo aplicados conforme a precedência.

## Galeria

Expanda **Galeria de ícones** para carregar uma página de até 12 itens. Busque por tecnologia, chave ou associação, filtre por categoria, alterne pacote e fundo e escolha 16, 24 ou 32 px. As duas versões de cada pasta aparecem juntas. A galeria integrada e a galeria offline em `examples/preview/gallery.html` compartilham os dados gerados e os SVGs distribuídos.

## Product Icons e geração

O VS Code lê o descritor `product-icons/devlite-product-icon-theme.json` e a fonte WOFF local. Os 19 glifos priorizam as principais views, terminal, contas, configuração, problemas, Git, notificações, navegação e criação de arquivos e pastas. O VS Code fornece o fallback dos identificadores restantes.

Para editar a fonte, ajuste os contornos em `product-icons/glyphs.json`. Em um ambiente Python isolado com FontTools 4.63.0, rode `npm run generate:product-icons` e `python3 scripts/generate-product-icons.py --check`. A fonte é versionada, por isso o build normal usa apenas as ferramentas Node.js já instaladas. [API de Product Icon Themes](https://code.visualstudio.com/api/extension-guides/product-icon-theme)

## Roteiro de validação manual

1. Instale o VSIX 1.0.0 em uma instância funcional de VS Code 1.90 ou posterior. Para isolar preferências de teste, use um perfil separado e abra `examples/devlite-preview.code-workspace`.
2. Abra pelo ícone da Activity Bar e pelo comando. Confirme logotipo, versão, licença, configurações ativas, tradução e foco ao navegar com Tab, Shift+Tab, Enter e leitor de tela.
3. Selecione cada perfil e altere um dos três temas. Confira que os cartões apenas atualizam a prévia. Aplique no escopo de Workspace e confira as três preferências no editor de configurações.
4. Use o seletor nativo para alterar um valor após a aplicação. Restaure no Studio e confira que apenas os outros valores voltam. Teste o cancelamento e a confirmação da remoção de substituições. Repita no escopo de Usuário e em janela sem workspace, onde essa opção fica indisponível.
5. Compare Dark e Light, os quatro pacotes e os Product Icons DevLite e padrão. Verifique os símbolos em 16 px. Na galeria, teste busca, categorias, paginação, os dois fundos e os três tamanhos com as pastas abertas e fechadas.
6. Repita os fluxos em português do Brasil e inglês. Use **Configure Display Language**, selecione **Português (Brasil)** e confirme o idioma do painel depois de reiniciar. Confira o seletor nativo pelo comando separado e inspecione o console da Webview para erros de CSP e arquivos ausentes.
7. No terminal integrado, use a [amostra ANSI](../examples/preview/README.md) com os 16 códigos e compare a legibilidade em Dark e Light.
