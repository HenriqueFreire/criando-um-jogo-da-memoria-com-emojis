# Criando um Jogo da Memória com Emojis Utilizando JavaScript

Desafio de projeto do bootcamp **Potência Tech iFood - Desenvolvimento de Jogos (DIO)**: jogo da memória com emojis nativos, construído com HTML5, CSS3 e JavaScript puro.

## Funcionalidades

- Tabuleiro **4×4** com 8 pares de emojis embaralhados (algoritmo *Fisher-Yates*).
- Efeito de rotação **3D (`rotateY`)** com CSS.
- Contador de **jogadas**, **cronômetro** e **recorde** (menor número de jogadas) salvo em `localStorage`.
- Efeitos sonoros procedurais via Web Audio API com botão e atalho `M`.
- Tela de vitória com resumo da partida e botão de reinício rápido.

## Estrutura

```text
├── index.html
├── src/
│   ├── scripts/engine.js
│   └── styles/ (reset.css, main.css)
└── README.md
```

## Referência do desafio

- [digitalinnovationone/js-emoji-memory-game](https://github.com/digitalinnovationone/js-emoji-memory-game)

## Como jogar

Abra o arquivo `index.html` diretamente no navegador.
