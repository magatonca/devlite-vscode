# Relatório da Fase 3

**DevLite Studio Theme 0.3.0** · 27 de novembro de 2026

## Estado inicial

A versão 0.2.1 tinha dois temas de cores, quatro File Icon Themes, 1.062 SVGs gerados, 443 associações, 32 pastas nomeadas, galeria offline e 18 testes aprovados. O projeto já declarava VS Code 1.90 como versão mínima e mantinha Node.js 20 para desenvolvimento. O diretório .git não continha uma árvore reconhecida pelo Git. O launcher Snap já estava bloqueado na revisão anterior.

## Entrega

- **DevLite Product Icons.** 19 ícones originais com fonte WOFF local e descritor separado dos temas de ícones de arquivos. Os 19 IDs foram conferidos no código-fonte do VS Code 1.90.0. O VS Code fornece os ícones dos IDs sem mapeamento. [API de Product Icon Themes](https://code.visualstudio.com/api/extension-guides/product-icon-theme)
- **Customization Studio.** A barra de atividade e o comando Abrir personalização abrem a Webview. O comando Abrir seletores nativos mantém os atalhos anteriores. O painel apresenta marca, versão, configurações ativas, licença, cartões com amostras de editor, Explorer, terminal, SVGs e glifos de interface.
- **Perfis.** Seis combinações editáveis. Full Stack, Frontend, Backend, DevOps, Database e System Developer. Apenas as escolhas explícitas são gravadas, no escopo de Usuário ou Área de trabalho.
- **Histórico.** Restaura a última alteração por escopo e preserva valores alterados externamente. A remoção de substituições visuais pede confirmação do VS Code.
- **Galeria.** Busca, categorias, quatro pacotes, dois fundos, três tamanhos, associações e estados de pastas. Carregamento ao expandir e paginação de até 12 itens. A galeria offline de desenvolvimento usa o mesmo catálogo.
- **Localização.** Contribuições, comandos, textos, descrições dos perfis e erros em inglês e português do Brasil. Nomes comerciais foram mantidos.

## Arquivos

- Criados `product-icons/glyphs.json`, `devlite-product-icons.woff` e `devlite-product-icon-theme.json` no diretório `product-icons/`, além de `scripts/generate-product-icons.py`.
- Criados `src/profiles/{catalog,preferences}.ts`, `src/webview/{protocol,studio}.ts`, `media/{devlite.svg,studio.css,studio.js}` e `tests/studio.test.cjs`.
- Atualizados `src/extension.ts`, `package.json`, `package-lock.json`, `.vscodeignore`, traduções, gerador de ícones e testes de registro e empacotamento. Os dados gerados da galeria foram movidos para `media/gallery-data.js` e a galeria offline passou a usar esse arquivo.
- Atualizados os READMEs, CHANGELOG, THIRD_PARTY_NOTICES e documentos de arquitetura, segurança, licenciamento, especificação e roadmap. Criado [guia do Studio](../docs/studio.md).
- Gerado `artifacts/devlite-studio-theme-0.3.0.vsix`.

## Verificações

| Tipo | Resultado |
| --- | --- |
| Compilação | TypeScript 5.9.3 passou com Node.js 26 e Node.js 20.20.0 |
| Testes automatizados | 25 aprovados, incluindo as suítes anteriores, sete casos novos e o teste do VSIX |
| Unitários | WOFF e mapeamentos, perfis, IDs, protocolo, gravação, restauração e reversão |
| Integração simulada | Provedor com API simulada e Webview com DOM simulado. Validados CSP, traduções, escopos, confirmação, prévia e paginação |
| Integração real e visual | Pendentes. O launcher Snap voltou a recusar a execução por confinamento |
| Geração | Geradores de temas e ícones em `--check`; fonte WOFF e descritor regenerados byte a byte com FontTools 4.63.0 |
| Empacotamento | VSCE 3.6.2, `npm run test:vsix` e `unzip -t` passaram. Os 1.068 recursos de temas e ícones de arquivos coincidem byte a byte com o VSIX 0.2.1 |

**Pacote** 1.097 entradas · **538.104 bytes**  
**SHA-256** `467775a85b229ac13b49fad3ff4bef678548a68e59b51b6d5848302c4558f308`

A revisão da interface em VS Code real, incluindo renderização da fonte, leitores de tela, foco, escopos e mudanças externas, continua pendente. A API do VS Code não oferece uma transação atômica para as três chaves. O Studio verifica o valor imediatamente antes de escrever e tenta reverter alterações parciais que ainda coincidam com o valor gravado. [Segurança](../docs/seguranca.md)

## Auditoria

A consulta inicial ao npm falhou na resolução DNS. A repetição com acesso ao registro retornou três alertas moderados e nenhum alto ou crítico. As entradas referem-se a `@vscode/vsce@3.6.2`, que herda o alerta de `glob@11.1.0`, e a `minimatch@10.2.6`, transitiva de `glob`. Os avisos afetam disponibilidade durante o empacotamento e as três dependências estão ausentes do VSIX. A cadeia permaneceu fixa para manter Node.js 20. O npm indica VSCE 4.1.1, que exige Node.js 22. Os avisos transitivos indicam `glob@14.0.2` e `minimatch@11.0.1`, fora dos intervalos atuais. [Aviso do glob](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) · [Aviso do minimatch](https://github.com/advisories/GHSA-g3hv-75wg-m249)

## Instalação e próxima fase

Em um VS Code funcional 1.90 ou posterior, use **Extensões: Instalar do VSIX...**, selecione [o pacote 0.3.0](../artifacts/devlite-studio-theme-0.3.0.vsix) e abra **DevLite Studio: Abrir personalização**. O [roteiro manual](../docs/studio.md#roteiro-de-validação-manual) inclui configuração isolada, escopos, acessibilidade, restauração, idiomas e estresse da galeria.

Após autorização para a Fase 4, a proposta é migrar a ferramenta de empacotamento para Node.js 22 ou outra linha LTS suportada em ambiente isolado, revisar o lockfile, executar integração e revisão visual no VS Code mínimo e repetir auditoria e empacotamento. [Ciclo de suporte do Node.js](https://nodejs.org/en/about/eol)
