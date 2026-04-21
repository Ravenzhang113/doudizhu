export interface Player {
  name: string;
  position: 'left' | 'center' | 'right';
}

export interface Round {
  roundNumber: number;
  landlordIndex: number;
  bidScore: 1 | 2 | 3;
  landlordWon: boolean;
  landlordScore: number;
  scores: [number, number, number];
  createdAt: string;
}

export interface Game {
  id: string;
  status: 'playing' | 'paused' | 'finished';
  players: [Player, Player, Player];
  rounds: Round[];
  createdAt: string;
  updatedAt: string;
  finishedAt?: string;
}
