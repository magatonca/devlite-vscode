# Amostras para revisão visual

Abra os arquivos no VS Code e troque de tema com **Preferências: Tema de Cores**. Compare comentários, strings, identificadores, operadores e seleção de texto. Para analisar uma cor, use **Developer: Inspect Editor Tokens and Scopes**.

- **Exemplos fictícios** em várias linguagens.
- *Ênfase*, `código inline` e um [link relativo](example.json).
- Use **Tab** para conferir o foco nas interações do editor.

```ts
const sample = { label: 'Orbit', points: 8 };
```

Para conferir as 16 cores ANSI no terminal, rode em Bash.

```bash
for code in {30..37} {90..97}; do printf '\033[%sm%3s Teste\033[0m\n' "$code" "$code"; done
```

## Ícones e workspace

Abra `../devlite-preview.code-workspace` no VS Code para ver amostras em duas raízes. Alterne o seletor de temas de cores entre DevLite Dark e DevLite Light e o seletor de ícones entre Colorful, Minimal, Neon e Mono. Expanda e recolha pastas, confira os nomes exatos de configuração e compare o resultado com `gallery.html`.

A galeria funciona diretamente em um navegador por `file://`. Alterne **Pacote**, **Fundo** e **Tamanho** entre 16, 24 e 32 px. Filtre por **Categoria** ou pesquise tecnologias e associações, como `Docker Compose`, `docker-compose.yml` e `tsx`. Selecione **Pastas** para comparar os estados fechado e aberto lado a lado. A galeria e as amostras dispensam servidor e instalação de dependências.
