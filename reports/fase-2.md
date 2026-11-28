# Relatório consolidado da Fase 2

**DevLite Studio Theme 0.2.0** · 27 de novembro de 2026

## Estado inicial e escopo

A versão 0.1.0 é a entrega histórica da Fase 1. No início desta revisão, o manifesto e o VSIX de trabalho já estavam em 0.2.0, com quatro temas de cores, o tema Colorful preliminar, cinco SVGs originais, seletores nativos bilíngues, amostras e testes. O diretório .git continuava vazio e o Git não reconhecia a árvore de trabalho.

O [roadmap definitivo](../docs/roadmap.md) consolida cinco fases. A Fase 2 reúne Dark, Light, a biblioteca SVG e os quatro pacotes de ícones na versão 0.2.0. As paletas existentes de Dark e Light foram mantidas. O manifesto, os geradores e o pacote contêm somente esses dois temas. Os cinco SVGs iniciais continuam preservados no código-fonte e o identificador `devlite-colorful` permanece disponível.

## Entrega

| Tema de cores | Base | Propriedades de interface | Regras TextMate | Seletores semânticos | ANSI |
| --- | --- | ---: | ---: | ---: | ---: |
| DevLite Dark | `vs-dark` | 297 | 30 | 27 | 16 |
| DevLite Light | `vs` | 297 | 30 | 27 | 16 |

A contagem de interface inclui as cores ANSI. Os dois temas mantêm o mapeamento para editor, Explorer, barras, terminal, Git e diff, IntelliSense, depuração, minimapa, notificações, foco, seleção e estados ativos. [Paletas definitivas](../docs/paletas.md)

| Pacote de ícones | SVGs distintos gerados, claros e escuros |
| --- | ---: |
| DevLite Colorful | 282 |
| DevLite Minimal | 282 |
| DevLite Neon | 282 |
| DevLite Mono | 216 |
| **Total** | **1.062** |

A biblioteca contém **45 motivos geométricos** e **108 desenhos-base distintos**, contados pela geometria das composições de arquivos e pastas antes da aplicação dos estilos. Foram gerados **1.062 SVGs com conteúdo distinto**. Cada pacote usa o mesmo conjunto de **443 associações por tipo e chave**, com 177 extensões, 225 nomes de arquivos e 41 IDs de linguagem. Existem 413 chaves textuais diferentes quando coincidências entre categorias são descontadas. Estilos e variantes de fundo não entram na contagem de associações.

Há **32 pastas nomeadas** com estados aberto e fechado. O fallback de pasta e a raiz também têm os dois estados, e arquivos sem associação têm ícone genérico. Os ícones usam desenhos geométricos originais sob licença MIT. A galeria e o workspace demonstram os SVGs e os mapeamentos sem depender de conexão. [Biblioteca e métricas](../docs/icones.md) · [Licenciamento](../docs/licenciamento.md)

## Arquivos

- **Temas.** Atualizados `themes/source/palettes.mjs` e `themes/source/render-theme.mjs`. Mantidos os dois JSONs oficiais em `themes/generated/` e removidos os dois JSONs que saíram do escopo.
- **Ícones.** Criados `icons/source/{catalog,glyphs,styles,render-icons}.mjs`, `scripts/generate-icons.mjs`, `icons/generated/{colorful,minimal,neon,mono}/` e os descritores de Minimal, Neon e Mono. Atualizado `icon-themes/devlite-colorful-icon-theme.json`.
- **Demonstração.** Criados `examples/devlite-preview.code-workspace`, `examples/workspace/` e `examples/preview/gallery.{html,css,js}` com `gallery-data.js` gerado. Atualizado o roteiro em `examples/preview/README.md`.
- **Manifesto e testes.** Atualizados `package.json`, `.vscodeignore`, `tests/extension.test.cjs`, `tests/themes.test.mjs`, `tests/theme-contrast.mjs` e `tests/vsix.test.cjs`. Criado `tests/icons.test.mjs`. Mantidos o lockfile 0.2.0 e o runtime TypeScript existentes.
- **Documentação.** Atualizados os READMEs, CHANGELOG, THIRD_PARTY_NOTICES, os relatórios e as páginas de arquitetura, escopo, roteiro, identidade visual, paletas, acessibilidade e licenciamento. Criado `docs/icones.md`.
- **Artefato.** Regenerado `artifacts/devlite-studio-theme-0.2.0.vsix`.

## Validação

| Verificação | Resultado |
| --- | --- |
| Compilação | TypeScript 5.9.3 passou em `npm test` e durante `npm run package` |
| Testes automatizados | **18 aprovados, zero falhas**, incluindo os testes anteriores e as suítes de ícones, galeria e VSIX |
| Geração | Ambos os geradores passaram em `--check`. O teste também compara os SVGs no disco com a geração |
| SVGs | 1.062 arquivos analisados como XML válido. A suíte confere grade 16 × 16, caminhos locais e ausência de scripts, raster e referências externas |
| Contraste de temas | 408 pares passaram. Texto principal do editor em Dark 14,01:1 e em Light 13,68:1. Menor contraste de sintaxe 4,67:1 em Dark e 4,79:1 em Light |
| Contraste de ícones | 4.248 comparações em fundos do Explorer, hover e seleção. Mínimo de 4,33:1, acima do limite de 3:1 |
| Galeria | Teste de DOM simulado aprovou os quatro seletores de pacote e os dois fundos e resolveu as imagens locais a 16 × 16 |
| Empacotamento | VSCE 3.6.2 gerou o VSIX. `npm run test:vsix` passou na comparação dos recursos com o projeto. `unzip -t` confirmou a integridade do ZIP |

Foram mantidas as metas de 4,5:1 para texto normal e 3:1 para indicadores verificados. Ambos os temas também passam na meta de 7:1 para texto principal nas superfícies testadas. [Escopo das medições e exceções](../docs/acessibilidade.md)

O VSIX tem **1.083 entradas** e **502.755 bytes** (490,97 KiB). Inclui os dois temas, os quatro descritores e os 1.062 SVGs usados em runtime. As fontes dos geradores, a galeria, o workspace, os testes e as dependências de desenvolvimento ficam fora do pacote.

**SHA-256** `0506cbe8f1eb0408e3125584f0c6417866a31e565ed31f6644e32c308fa5ee9e`

## Auditoria de dependências

A consulta de `npm audit --json` inicialmente falhou na resolução DNS. A nova tentativa com rede autorizada retornou três entradas moderadas, sem entradas altas ou críticas. `npm ls` confirmou a cadeia instalada.

| Pacote instalado | Relação | Impacto | Versão corrigida ou atualização indicada |
| --- | --- | --- | --- |
| `@vscode/vsce@3.6.2` | Desenvolvimento direto | Herdado de `glob` no empacotador | VSCE 4.1.1, conforme o npm |
| `glob@11.1.0` | Transitiva do VSCE | Travessia pode continuar após cancelamento, consumindo CPU e I/O | `glob@14.0.2` |
| `minimatch@10.2.6` | Transitiva via `glob` | Padrões não confiáveis podem elevar o consumo de CPU e memória em configurações afetadas | `minimatch@11.0.1` |

O uso no projeto é local, durante a compilação do pacote, com regras versionadas. A extensão tem zero dependências npm de runtime e a inspeção do VSIX confirmou a ausência dos três pacotes. [Aviso do glob](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) · [Aviso do minimatch](https://github.com/advisories/GHSA-g3hv-75wg-m249)

As duas correções transitivas estão fora dos intervalos atuais. O VSCE 4.1.1 indicado requer Node.js 22 ou posterior, enquanto o projeto aceita Node.js 20 LTS. Como a auditoria não indicou correção estável compatível com essa base, as versões foram mantidas.

## Validação visual e instalação manual

O VS Code instalado é o Snap 1.148.0. Nesta revisão, `code --version` voltou a falhar com a recusa de confinamento do `snap-confine`. A investigação anterior reproduziu a falha fora do sandbox, identificou AppArmor habilitado no kernel e encontrou o socket do snapd. A causa específica ficou sem confirmação. A inspeção visual no VS Code e a revisão gráfica da galeria em navegador continuam pendentes.

1. Em um VS Code desktop funcional, versão 1.90 ou posterior, abra a paleta de comandos e execute **Extensões: Instalar do VSIX...**. Escolha [o VSIX 0.2.0](../artifacts/devlite-studio-theme-0.2.0.vsix).
2. Em **Preferências: Tema de Cores**, alterne entre DevLite Dark e DevLite Light. Em **Preferências: Tema de Ícones de Arquivo**, selecione Colorful, Minimal, Neon ou Mono. **DevLite Studio: Abrir personalização** dá acesso a ambos os seletores.
3. Abra [o workspace de demonstração](../examples/devlite-preview.code-workspace). Compare raiz, pastas abertas e fechadas, nomes de configuração, arquivos genéricos, foco e seleção nos dois temas de cores.
4. Abra [a galeria HTML](../examples/preview/gallery.html) em um navegador. Alterne pacote e fundo para revisar as oito combinações em 16 × 16 pixels.

## Pendências

A Fase 3 aguarda autorização explícita. Ela reúne Product Icon Theme, painel gráfico, seis perfis de desenvolvimento e expansão da internacionalização PT-BR e EN-US.
