# Diagnóstico do ambiente

Coleta em 27 de novembro de 2026, no diretório `/home/magaton/DevLite-Studio-Theme`.

| Item | Resultado |
| --- | --- |
| Sistema | DevLite OS 1.0 Developer + Network Edition, base Ubuntu 24.04.5 LTS Noble |
| Arquitetura | x86_64 |
| Memória | 5,6 GiB totais e 2,4 GiB disponíveis na coleta. Swap de 4,0 GiB |
| Disco | /dev/sda2, 110 GiB totais e 89 GiB disponíveis na coleta |
| Node.js e npm | 26.13.1 e 11.20.0 |
| Git | 2.43.0. Diretório .git vazio e protegido, sem árvore Git reconhecida |
| VS Code | Snap 1.148.0, identificado pelo manifesto instalado. O launcher recusou execução no ambiente com mensagem do snap-confine sobre confinamento |
| TypeScript | 7.0.2 global, 5.9.3 local para o projeto |
| Empacotamento | VSCE sem binário global detectado. @vscode/vsce 3.6.2 instalado no projeto |

A primeira instalação npm falhou na resolução DNS. A execução com acesso autorizado à rede instalou as ferramentas localmente. Nenhuma instalação global foi realizada.
