# Complementação da Fase 2

**DevLite Studio Theme 0.2.1** · 27 de novembro de 2026

A revisão partiu da versão 0.2.0, que já continha as duas paletas oficiais, a biblioteca SVG, os quatro pacotes e o workspace de demonstração. A versão 0.2.1 preserva as paletas, os desenhos, as associações e os seletores independentes. A galeria passou a oferecer busca por tecnologia, nome, extensão ou ID de linguagem, filtros por categoria, exibição das associações e tamanhos de 16, 24 e 32 px. As pastas aparecem lado a lado nos estados fechado e aberto. O roadmap segue com as fases 0 a 4.

## Inventário

| Medida | Resultado |
| --- | ---: |
| Temas de cores, Dark e Light | 2 |
| File Icon Themes, Colorful, Minimal, Neon e Mono | 4 |
| Desenhos-base distintos por geometria | 108 |
| Motivos geométricos na biblioteca | 45 |
| SVGs gerados, distintos por conteúdo | 1.062 |
| Associações, por tipo e chave | 443 |
| Pastas nomeadas com ícones abertos e fechados | 32 |

As associações incluem 177 extensões, 225 nomes e 41 IDs de linguagem. O total corresponde a 413 chaves textuais distintas após descontar coincidências entre categorias. Estilos e fundos não multiplicam a contagem. Arquivos genéricos, pastas genéricas e raízes também têm ícones. [Biblioteca e cobertura](../docs/icones.md) · [Roadmap](../docs/roadmap.md)

## Testes e empacotamento

- `npm test`, a compilação TypeScript e `npm run test:vsix` passaram. A execução conjunta registrou **18 testes aprovados e zero falhas** com Node.js 26.13.1 e com um binário local Node.js 20.20.0. A compilação e o modo `--check` dos geradores também passaram com Node.js 20.20.0.
- Os geradores passaram com `--check` e os 1.062 SVGs foram analisados como XML válido. Os testes conferiram dimensões, referências locais, ausência de scripts e referências externas, associações, estados das pastas e caminhos de todas as imagens exibidas pela galeria.
- Os 408 pares verificados para as paletas e as 4.248 comparações de contraste dos ícones passaram. O menor contraste de sintaxe foi 4,67:1 em Dark e 4,79:1 em Light. O menor contraste de traço dos ícones foi 4,33:1. [Metodologia de contraste](../docs/acessibilidade.md)
- `npm run package` e `unzip -t` passaram. O VSIX contém os dois temas, os quatro descritores, os 1.062 SVGs de runtime e as traduções. A galeria, o workspace e as dependências de desenvolvimento ficaram fora do pacote. A comparação SHA-256 dos 1.068 recursos de tema e ícones confirmou os mesmos bytes do VSIX 0.2.0.

**VSIX** `artifacts/devlite-studio-theme-0.2.1.vsix` · 1.083 entradas · **502.842 bytes**  
**SHA-256** `78358980c12375c8aab662727c38bb75d5bb30d4df5e63bae01d942959993655`

## Auditoria e limitações

A primeira tentativa de auditoria falhou na resolução DNS. A consulta com acesso ao registro npm confirmou **três alertas moderados**, sem alertas altos ou críticos.

| Dependência de desenvolvimento | Relação | Correção indicada |
| --- | --- | --- |
| `@vscode/vsce@3.6.2` | Direta, afetada via `glob` | VSCE 4.1.1 |
| `glob@11.1.0` | Transitiva | 14.0.2 |
| `minimatch@10.2.6` | Transitiva via `glob` | 11.0.1 |

Os dois avisos transitivos afetam disponibilidade durante o empacotamento. Nenhuma dessas dependências está no VSIX. A recomendação atual do npm exige VSCE 4.1.1 e Node.js 22, e as correções transitivas ficam fora dos intervalos instalados. As versões foram mantidas para preservar Node.js 20. [Aviso do glob](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) · [Aviso do minimatch](https://github.com/advisories/GHSA-g3hv-75wg-m249)

O launcher do VS Code Snap voltou a falhar com a recusa de confinamento do `snap-confine`. A galeria foi testada por DOM simulado, e a inspeção gráfica no navegador e no VS Code permanece pendente. O diretório fornecido não tem uma árvore Git reconhecida, portanto o histórico da versão anterior permanece documentado no [relatório 0.2.0](fase-2.md) e no VSIX anterior.

## Instalação e teste manual

1. Em um VS Code desktop funcional, versão 1.90 ou posterior, execute **Extensões: Instalar do VSIX...** e escolha [o pacote 0.2.1](../artifacts/devlite-studio-theme-0.2.1.vsix).
2. Use **Preferências: Tema de Cores** para alternar entre Dark e Light e **Preferências: Tema de Ícones de Arquivo** para escolher qualquer um dos quatro pacotes.
3. Abra [o workspace de demonstração](../examples/devlite-preview.code-workspace) e confira os estados aberto e fechado das pastas e das raízes, as associações e o contraste durante foco e seleção.
4. Abra [a galeria local](../examples/preview/gallery.html) no navegador. Busque por `docker-compose.yml`, selecione a categoria **Pastas** e compare os três tamanhos nos dois fundos.

A Fase 3 aguarda autorização explícita.
