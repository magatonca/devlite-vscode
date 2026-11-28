# Relatório consolidado da Fase 4

**DevLite Studio Theme 1.0.0-rc.1** · 28 de novembro de 2026

## Parecer técnico

**Não aprovado para lançamento público.** A candidata local está disponível para validação. A revisão final com navegação por teclado e leitor de tela, o teste gráfico em português do Brasil e a matriz Windows/macOS permanecem pendentes. O [roteiro de validação manual](../docs/studio.md#roteiro-de-validação-manual) deve ser executado antes da aprovação.

## Estado inicial e mudanças

A versão 0.3.0 tinha 25 testes aprovados e três alertas moderados na ferramenta de desenvolvimento. O Snap impedia a integração gráfica. A pasta .git fornecida continuou sem uma árvore Git reconhecível. O projeto preservou a API mínima de VS Code 1.90.0.

Os dois temas, os quatro pacotes de ícones com 443 associações e 32 pastas, os 19 Product Icons e os seis perfis foram mantidos. Os 1.068 recursos declarativos de temas e de ícones de arquivos e os bytes da fonte WOFF coincidem com o VSIX 0.3.0. A revisão tornou explícitos peso e estilo do descritor da fonte e corrigiu o fundo das prévias da galeria. A extensão continua offline, sem dependências npm em execução e sem telemetria própria.

O build usa Node.js 24.22.3, com Node.js 22.23.5 também verificado. O VSCE 4.1.1 removeu glob da cadeia vulnerável. O override restrito ao empacotador fixou minimatch 11.0.1. As auditorias consultaram o registro npm e retornaram **zero alertas** na produção e na árvore completa. [Segurança](fase-4-seguranca.md)

## Candidata

| Item | Resultado |
| --- | --- |
| VSIX | `devlite-studio-theme-1.0.0-rc.1.vsix` |
| Tamanho | 545.515 bytes |
| Entradas no ZIP | 1.098 |
| SHA-256 | `83e5991f4a5be0678a6e76a2c6bd9c10640142cd209b2e8d9d68532bf29f5602` |

O VSCE aceitou o sufixo para empacotamento local e os dois CLIs portáteis aceitaram sua instalação. O inventário registra os caminhos e os tamanhos e verificou exclusões e padrões de credenciais. [VSIX](../artifacts/devlite-studio-theme-1.0.0-rc.1.vsix) · [SHA-256](../artifacts/devlite-studio-theme-1.0.0-rc.1.vsix.sha256) · [Inventário](../artifacts/devlite-studio-theme-1.0.0-rc.1.vsix.inventory.json) · [Notas](../docs/release-notes-rc.1.md)

## Resultados de testes

- **Automatizados.** 25 casos JavaScript, incluindo unitários, Host e DOM simulados e integridade do pacote. Dois casos Python verificaram o instalador. Compilação TypeScript, geradores de temas e SVG, regeneração da WOFF, ZIP e checksum passaram.
- **Integração real.** Instalação, ativação, comandos, escopo de Workspace e desinstalação foram exercitados nos dois VS Code portáteis. No 1.148.0, a Webview real exibiu os seis perfis e passou na busca, no filtro de pastas, na prévia de 32 px, no fundo claro corrigido e na aplicação e restauração em Usuário e Workspace. A alteração externa no pacote de ícones permaneceu. O teste de PT-BR instalou o pacote de idioma oficial, mas a instância continuou em inglês.
- **Visual.** Capturas reais de Dark, Light, dos quatro pacotes no Explorer, do Studio e da galeria integrada. A leitura das capturas e a inspeção no Chromium detectaram o fundo incorreto na prévia clara, corrigido e revalidado. O teste de contraste programático de ANSI passou. A renderização do terminal e o fluxo completo por teclado e leitor de tela continuam pendentes. [Capturas da candidata](../assets/screenshots/rc.1/)
- **Segurança.** Zero alertas npm, validação da CSP, IDs e escopos, verificação amostral de credenciais e URLs e ausência de dependências de desenvolvimento no VSIX.
- **Multiplataforma.** Node.js 22 e 24 executados no Linux x86_64. Windows e macOS aguardam execução da matriz GitHub Actions. [Compatibilidade](fase-4-compatibilidade.md)
- **Desempenho.** 363.076 bytes de SVG, 2.140 bytes de WOFF, 129.657 bytes de catálogo e até 12 itens por página. As amostras de ativação e foco vieram do Extension Host em tela virtual. [Desempenho](fase-4-desempenho.md)

## Instalação e preparação externa

Verifique o SHA-256 e instale pela paleta **Extensões: Instalar do VSIX...** em uma instância funcional de VS Code. A identidade comercial contém a marca existente, [ícone 128 × 128](../assets/brand/icon.png), [banner](../assets/brand/banner.png) e [arte promocional](../assets/brand/promo-light.png). Esses materiais foram derivados da identidade da extensão. Compare com a marca oficial do DevLite OS antes de integrar. [Instalação e desinstalação](../docs/installation.md)

Os workflows validam instalação bloqueada por lockfile, testes, auditoria, WOFF e pacote, além de preparar artefatos de tags candidatas. A checagem pública não confirmou a disponibilidade do publisher `magatonca`. O procedimento de upload manual, os controles de aprovação e a conferência posterior estão na documentação. [Marketplace](../docs/marketplace.md) · [Checklist](../docs/release-checklist.md)

O instalador offline para DevLite OS foi exercitado com o CLI portátil em um perfil temporário. A segunda execução foi idempotente, um valor de tema existente permaneceu intacto e a reversão restaurou byte a byte o JSONC de teste. As instruções de ISO, atualização e opt-in acompanham o script. [Integração](../docs/devlite-os.md)

A validação manual pendente e a autorização final são necessárias antes de gerar a versão definitiva e iniciar as etapas externas.
