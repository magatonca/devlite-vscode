# Encerramento do desenvolvimento

**DevLite Studio Theme 1.0.0-rc.2** · 28 de novembro de 2026

Este relatório registra o estado da RC.2 antes da decisão final. A aprovação posterior está no [relatório da versão 1.0.0](lancamento-1.0.0.md).

O escopo funcional e visual está congelado. A versão definitiva 1.0.0 permanece condicionada às verificações abaixo. Esta revisão alterou somente a documentação de encerramento.

## Evidência por ambiente

| Verificação | Resultado |
| --- | --- |
| Homologação visual da RC.2 pelo responsável | Confirmados a interface central, o acesso rápido lateral, o ícone na Activity Bar, a identidade visual, os seis perfis, a tradução dos perfis apresentados, os indicadores de seleção e de alterações pendentes, o seletor de escopo, a barra fixa e a versão exibida. |
| Linux x86_64 | Integração real registrada com VS Code portátil 1.90.0 e 1.148.0, incluindo instalação e desinstalação. Na versão estável foram exercitados a Webview, a seleção por escopo, a restauração, o fluxo de teclado nos cartões e a amostra ANSI. |
| PT-BR completo | Pendente. O teste portátil anterior abriu em inglês mesmo com o pacote de idioma instalado. A confirmação visual dos perfis pelo responsável cobre parte da interface. |
| Leitor de tela | Pendente. A busca local por executáveis e lançadores não encontrou um leitor de tela disponível. A validação automatizada de semântica e teclado permanece registrada separadamente. |
| Windows e macOS | Pendentes. O ambiente atual é Linux x86_64. A matriz remota está configurada, mas o projeto local não tem remoto configurado e não há evidência de execução nesses sistemas. |

A compilação, os geradores, os testes de pacote e o checksum foram reconferidos localmente. O VSIX permanece idêntico ao da homologação da RC.2. [Evidências da RC.2](finalizacao.md) · [SHA-256](../artifacts/devlite-studio-theme-1.0.0-rc.2.vsix.sha256)

## Roteiro manual

Faça os testes em um perfil separado. Use o mesmo VSIX e verifique o SHA-256 conforme o [guia de instalação](../docs/installation.md). Anote sistema e versão, versão do VS Code, idioma, leitor de tela e resultado de cada passo.

1. **PT-BR.** Configure o idioma de exibição para Português (Brasil), reinicie o VS Code e abra a aba pela Activity Bar e pelo comando. Confira cabeçalhos, nomes dos perfis, rótulos e mensagens. Na galeria, valide pesquisa, filtro e paginação. Aplique no escopo Usuário e depois em um workspace descartável. Altere um dos temas fora do Studio, restaure e confirme que a edição externa foi preservada. Confira também o cancelamento da redefinição e suas mensagens em português.
2. **Leitor de tela.** Em ambiente com Orca, Narrador, NVDA ou VoiceOver, ative o leitor e percorra a visão lateral e a aba com Tab e Shift+Tab. Confira os anúncios de nomes, foco, seleção de perfil e tema, escopo, alterações pendentes, resultado da aplicação e restauração e contagem da galeria. Acione os controles com Enter e Espaço. Registre onde o anúncio, a ordem ou o foco divergir do esperado.
3. **Windows e macOS.** Em um VS Code desktop nativo de cada sistema, instale o VSIX, abra o Studio, alterne Dark e Light, teste os quatro pacotes de arquivo e os Product Icons. Confira a galeria, aplique e restaure em um workspace descartável, reinicie e verifique as preferências. Desinstale e confira o log do Extension Host. Execute também a matriz de build quando o repositório estiver autorizado.

## Critério de saída

Registre os resultados das três verificações e trate regressões impeditivas antes de gerar o pacote 1.0.0. Confirme separadamente publisher, repositório e autorização de publicação. [Checklist](../docs/release-checklist.md) · [Procedimento de publicação](../docs/marketplace.md)
