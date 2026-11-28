# Integração planejada com DevLite OS

A integração é executada na sessão do usuário, com Python 3 e um VS Code funcional, a partir do VSIX local. Inclua na ISO ou no atualizador o artefato aprovado, o SHA-256 obtido pelo canal confiável que distribui a imagem, a licença MIT e o script `integration/devlite-vscode.py`. Execute o script após a instalação do editor e a criação da sessão do usuário. Mantenha a integração isolada até a aprovação da versão definitiva.

```sh
python3 integration/devlite-vscode.py install \
  --vsix artifacts/devlite-studio-theme-1.0.0.vsix \
  --checksum artifacts/devlite-studio-theme-1.0.0.vsix.sha256
```

O comando usa o CLI `code`, verifica o hash, a extensão e a versão, preserva versões existentes diferentes e mantém um registro local para reversão. Se o instalador usa um perfil isolado, passe os diretórios correspondentes com `--user-data-dir`, `--extensions-dir` e `--state-dir`. Use `--code` para indicar o executável da distribuição portátil.

Opcionalmente informe `--apply /caminho/do/perfil/User/settings.json` com o editor fechado. O script preenche apenas valores ausentes no JSONC, preservando os demais valores e comentários. A identidade recomendada usa `DevLite Dark`, `devlite-colorful` e `devlite-product-icons`. Prefira o Studio para ajustes interativos em um perfil existente.

Para reverter, execute `python3 integration/devlite-vscode.py rollback` com o mesmo CLI, diretórios e registro. O script remove apenas uma instalação própria ainda na versão registrada. Se o arquivo de preferências contiver alterações externas, a reversão preserva o arquivo e informa a situação. Para um futuro atualizador, mantenha a decisão de migrar de versão separada da primeira instalação. Faça o teste da ISO em uma VM antes de incluir a integração na distribuição.
