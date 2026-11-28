# Desempenho da candidata

| Medida | Valor |
| --- | ---: |
| VSIX comprimido | 545.515 bytes |
| Entradas no ZIP | 1.098 |
| SVGs de arquivo e pasta | 1.062 |
| Tamanho bruto dos SVGs de arquivo e pasta | 363.076 bytes |
| Maior SVG de arquivo e pasta | 459 bytes |
| Fonte WOFF | 2.140 bytes |
| Catálogo integrado da galeria | 129.657 bytes |
| Limite por página da galeria | 12 itens, até 24 imagens no caso de pares de pastas |

O catálogo é compartilhado com a galeria offline. Imagens da galeria são criadas após sua expansão, paginadas e marcadas para carregamento preguiçoso. O painel pode carregar as amostras dos cartões antes da galeria. O código de produção não contém timers recorrentes, processos filhos nem serviço permanente. Os eventos da Webview são liberados no descarte da view.

## Medições no Extension Host

| VS Code portátil | Ativação em perfil novo | Delta de heap | Comando de foco |
| --- | ---: | ---: | ---: |
| 1.90.0 | 415,4 ms | 1.393.020 bytes | 205,6 ms |
| 1.148.0 | 164,4 ms | 2.418.476 bytes | 268,1 ms |

O tempo de ativação mede a resolução de `extension.activate()` em perfil novo. O delta é a variação do heap JavaScript do Extension Host entre duas leituras, sujeita a módulos compartilhados e coleta de lixo. O comando mede até a resolução do foco da view, sem incluir o tempo de renderização completa. As amostras foram colhidas em tela virtual Linux e não representam um benchmark de latência ou memória residente em produção.
