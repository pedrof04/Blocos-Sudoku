<div align="center">

<img src="public/favicon.svg" width="64" height="64" alt="Blocos Sudoku logo" />

# Blocos Sudoku

**Puzzle de blocos com regras de Sudoku. Sem anúncios.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com)
[![Android APK](https://img.shields.io/github/actions/workflow/status/pedrof04/Blocos-Sudoku/android.yml?style=flat-square&logo=githubactions&logoColor=white&label=APK)](https://github.com/pedrof04/Blocos-Sudoku/actions/workflows/android.yml)
[![Release](https://img.shields.io/github/v/release/pedrof04/Blocos-Sudoku?style=flat-square&logo=android&logoColor=white&label=Android&color=3DDC84)](https://github.com/pedrof04/Blocos-Sudoku/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

</div>

---

![screenshot placeholder](public/preview.png)

## Sobre

Blocos Sudoku é um jogo de puzzle onde arrastas peças para uma grelha 9x9 e limpas linhas, colunas e quadrados 3x3 completos, como no Sudoku. Foi feito como alternativa **sem anúncios** aos jogos do género, com código aberto e pronto para correr no browser ou como app Android.

## Instalar no Android

1. No telemóvel, abre a [última release](https://github.com/pedrof04/Blocos-Sudoku/releases/latest) e descarrega o ficheiro `.apk`.
2. Abre-o e, se o Android pedir, permite instalar apps desta fonte.

Requer Android 6.0 ou superior. As versões novas instalam-se por cima da anterior e mantêm o recorde.

## Funcionalidades

- 🧩 Grelha 9x9 com 3 peças de cada vez (34 formas diferentes)
- 👆 Drag and drop por toque, com pré-visualização de onde a peça vai cair
- 💥 Limpeza de linhas, colunas e quadrados 3x3, com flash visual
- 🔥 Pontuação com bónus por combos e por limpar várias unidades de uma vez
- 🏆 Recorde guardado localmente (`localStorage`)
- 📳 Vibração ao pegar, colocar e limpar
- 📴 Funciona offline
- 🚫 Zero anúncios, zero tracking

## Como se joga

1. Arrasta uma das 3 peças para a grelha. As peças não rodam.
2. Completa uma linha, coluna ou quadrado 3x3 para o limpar.
3. Limpar vários de uma vez ou em jogadas seguidas dá mais pontos.
4. O jogo acaba quando nenhuma das peças restantes cabe no tabuleiro.

## Stack

| Camada      | Tecnologia                               |
| ----------- | ---------------------------------------- |
| Linguagem   | TypeScript 5                             |
| Build       | Vite 7                                   |
| Gráficos    | HTML5 Canvas (sem framework de UI)       |
| Mobile      | Capacitor 7 (Android)                    |
| Build APK   | GitHub Actions + Gradle (Java 21)        |
| APK         | GitHub Releases (assinado)               |
| Guardar     | localStorage                             |
| Deploy web  | Vercel                                   |

## Correr localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/pedrof04/Blocos-Sudoku.git
cd Blocos-Sudoku

# 2. Instalar dependências
npm install

# 3. Arrancar o servidor de desenvolvimento
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) no browser. Para testar o toque, usa o modo telemóvel das DevTools (F12).

## Build para produção

```bash
npm run build
```

A pasta `/dist` fica pronta para deploy em qualquer hosting estático (Vercel, Netlify, GitHub Pages).

## Gerar a app Android

O APK é compilado no GitHub Actions ([`android.yml`](.github/workflows/android.yml)), sem precisar do Android Studio:

| Quando                              | O que acontece                                     |
| ----------------------------------- | -------------------------------------------------- |
| Push na `main`                      | Só confirma que a app compila                      |
| **Actions > Android APK > Run workflow** | Compila, assina e publica o APK em Releases   |

O número da versão (`1.0.N`) aumenta sozinho a cada build.

Também dá para lançar uma versão pelo terminal, com o [GitHub CLI](https://cli.github.com):

```bash
gh workflow run android.yml
```

### Assinatura

Para publicar, o workflow precisa de dois secrets no repositório:

| Secret              | Conteúdo                                     |
| ------------------- | -------------------------------------------- |
| `KEYSTORE_BASE64`   | Keystore em base64, com o alias `blocos`     |
| `KEYSTORE_PASSWORD` | Password da keystore                         |

Usa sempre a mesma chave, senão o Android recusa a atualização. Nunca a guardes no repositório.

### Compilar localmente

Com o [Android Studio](https://developer.android.com/studio) instalado:

```bash
npm run android       # build + sync + abre o Android Studio
```

> Se fizeres um fork, muda o `appId` em `capacitor.config.ts` e em `android/`, e usa a tua própria chave.

## Estrutura do projeto

```
├── index.html
├── capacitor.config.ts     # configuração da app Android
├── vite.config.ts
├── android/                # projeto Android (Capacitor)
├── .github/workflows/      # build do APK
├── public/
│   └── favicon.svg         # ícone da app
└── src/
    ├── pieces.ts           # formas das peças e geração aleatória
    ├── game.ts             # lógica: colocar, limpar, pontuação, fim de jogo
    ├── main.ts             # desenho em canvas e drag and drop
    └── style.css
```

## Licença

MIT. Livre para usar, modificar e distribuir.

---

<div align="center">
  <sub>Feito com ☕ e TypeScript · Inspirado no género de puzzles block + sudoku</sub>
</div>
