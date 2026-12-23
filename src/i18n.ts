const pt = {
  score: "PONTOS",
  best: "RECORDE",
  gameOver: "Fim de jogo",
  finalScore: "Pontos",
  finalBest: "Recorde",
  playAgain: "Toca para jogar outra vez",
};

const en: typeof pt = {
  score: "SCORE",
  best: "BEST",
  gameOver: "Game over",
  finalScore: "Score",
  finalBest: "Best",
  playAgain: "Tap to play again",
};

// Português se for a língua principal do dispositivo; inglês para todas as outras.
export const lang = /^pt\b/i.test(navigator.language) ? "pt" : "en";
export const text = lang === "pt" ? pt : en;
