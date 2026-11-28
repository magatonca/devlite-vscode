# Segurança da candidata 1.0.0-rc.1

Consulta ao registro npm em 28 de novembro de 2026.

| Árvore | Baixas | Moderadas | Altas | Críticas |
| --- | ---: | ---: | ---: | ---: |
| Produção, `npm audit --omit=dev` | 0 | 0 | 0 | 0 |
| Completa, `npm audit` | 0 | 0 | 0 | 0 |

O VSCE passou de 3.6.2 para 4.1.1, que retirou a dependência transitiva vulnerável de glob. A primeira auditoria com VSCE 4.1.1 ainda acusou minimatch 10.2.6 e propagou o alerta ao VSCE. O override restrito a `@vscode/vsce` resolveu minimatch para 11.0.1 e o empacotamento confirmou a compatibilidade dessa combinação no ambiente testado. A atualização resolveu os três alertas moderados registrados no ciclo anterior. O runner `@vscode/test-electron` também é exclusivo de desenvolvimento. [Aviso do glob](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) · [Aviso do minimatch](https://github.com/advisories/GHSA-g3hv-75wg-m249)

## Empacotamento e Webview

- O inventário conferiu os arquivos do VSIX e procurou assinaturas de chaves privadas, AWS, GitHub e npm nos recursos textuais. A varredura seletiva do código e o pacote tiveram zero correspondências. Esse método cobre os padrões examinados.
- O manifesto distribuído tem zero dependências npm em execução. Os SVGs passaram na validação de referências locais e a fonte é WOFF local.
- CSP com `default-src 'none'`, sem código inline, `unsafe-eval` ou conexão de rede. As raízes de recursos são `media/`, `icons/generated/` e `product-icons/`.
- O Host valida quatro operações, dois escopos e os IDs do manifesto. Nenhum comando arbitrário é aceito pela Webview. A confirmação de remoção de substituições é gerenciada pelo VS Code.
- A revisão detectou que um nome de tema externo que coincide com uma propriedade herdada, como `toString`, podia interromper a Webview na tradução. A consulta passou a aceitar apenas propriedades próprias do dicionário e o teste cobre a regressão.
- A restauração compara valores do escopo original e preserva edições externas. A API faz gravações separadas, então uma interrupção abrupta ou uma escrita concorrente no intervalo entre leitura e gravação pode exigir revisão manual.
- A extensão não envia telemetria própria. Serviços do próprio editor e de extensões Microsoft são independentes do DevLite.
