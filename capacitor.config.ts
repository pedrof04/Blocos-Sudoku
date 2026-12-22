import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'pt.pedroferr.blocossudoku',
  appName: 'Blocos Sudoku',
  webDir: 'dist',
  android: {
    backgroundColor: '#14172b',
    // Android 15+: evita que o jogo fique por baixo das barras do sistema.
    adjustMarginsForEdgeToEdge: 'auto',
  },
};

export default config;
