# Finalização local do DevLite Studio Theme

**Candidata 1.0.0-rc.2** · 28 de novembro de 2026

## Homologação recebida

A avaliação manual em PT-BR da 1.0.0-rc.1 confirmou Dark, Light, realce de PHP, TypeScript e React/TSX escuro, Explorer, identidade visual, abertura do Studio, tradução de comandos e perfis e adaptação ao tema claro. Essa evidência se refere à candidata anterior. Ela não substitui a validação funcional ou de acessibilidade das mudanças.

## Refinamentos

- **Studio.** A interface completa agora é uma aba central reutilizável. A Activity Bar exibe uma visão compacta com marca, versão, aparência ativa e perfil quando identificável. A aba mantém seleção por escopo, restauração e indicador de alterações pendentes em uma barra de ações separada da área rolável. Seletores, perfis, galeria, prévia e informações de privacidade ficam na mesma aba.
- **Colorful.** Foram desenhadas 35 silhuetas originais na grade de 16 px. Linux usa a ilustração própria na associação de pacotes Linux e Bash usa a associação de shell existente. O total de SVGs gerados é 1.076, incluindo variantes claras e escuras. O Colorful manteve 443 associações e 32 pastas. Os SVGs de Minimal, Neon e Mono permaneceram idênticos à rc.1. [Biblioteca](../docs/icones.md)
- **DevLite Light.** Apenas as duas cores de numeração de linhas mudaram. Medições WCAG de 8,56:1 para número inativo e 8,70:1 para número ativo sobre a linha realçada. O foco da entrada mediu 6,12:1 e o texto selecionado da lista 11,49:1, então esses valores foram preservados. DevLite Dark ficou idêntico. [Contraste](../docs/acessibilidade.md)
- **Segurança.** Produção e desenvolvimento tiveram zero alertas na consulta ao npm. O inventário do VSIX passou na busca por padrões conhecidos de credenciais. CSP e validação das mensagens foram mantidas. A visão compacta aceita somente inicialização e abertura da aba. A gravação continua restrita às três preferências autorizadas pelo manifesto.

## Verificação

- **28 testes automatizados** passaram, incluindo os 27 casos anteriores e a nova verificação das 35 silhuetas. Foram ampliados os testes de reutilização da aba, abertura pelo acesso rápido, indicador pendente e contraste. Compilação TypeScript, geração determinística, análise XML dos SVGs e integridade ZIP passaram.
- **Integração real.** Instalação, ativação, aba única e desinstalação verificadas no VS Code portátil 1.90.0 e 1.148.0. No 1.148.0, a Webview real confirmou a abertura pelo acesso rápido, seis perfis, paginação e filtro da galeria, seleção por escopo, restauração e preservação da alteração externa. Na amostra reduzida, a ativação resolveu em 146,5 ms e a abertura da aba em 15,8 ms pelo comando, medidos no Extension Host. O editor portátil continuou resolvendo o idioma como inglês após instalar e selecionar o pacote PT-BR. As traduções recentes foram verificadas na suíte simulada.
- **Acessibilidade e evidência visual.** Capturas reais do Studio e da galeria em tela de 1100 × 760. Com 766 px disponíveis na Webview, o título e a barra de ações permaneceram visíveis. O teste acionou Tab, Shift+Tab, Enter e Espaço nos cartões de perfis. O ambiente não disponibilizou um leitor de tela. O terminal integrado renderizou uma amostra com os 16 códigos ANSI no DevLite Dark por meio de um pseudoterminal real do VS Code em janela vazia. Os dois temas mantiveram as verificações automatizadas do terminal. [Capturas](../assets/screenshots/rc.2/)

## Artefato

| Item | Resultado |
| --- | --- |
| Versão | 1.0.0-rc.2 |
| VSIX | 549.789 bytes |
| SHA-256 | `9ec77c4f31392c9dc152f9476d8142ac4e79311b0f9d0cfb7ef92210c72c6c00` |

[VSIX](../artifacts/devlite-studio-theme-1.0.0-rc.2.vsix) · [SHA-256](../artifacts/devlite-studio-theme-1.0.0-rc.2.vsix.sha256) · [Inventário](../artifacts/devlite-studio-theme-1.0.0-rc.2.vsix.inventory.json) · [Instalação](../docs/installation.md)

**Parecer técnico.** A candidata está pronta para homologação local. O lançamento definitivo aguarda a verificação manual pendente, especialmente o fluxo com leitor de tela, e a autorização de publicação. [Roteiro manual](../docs/studio.md#roteiro-de-validação-manual) · [Checklist](../docs/release-checklist.md)
