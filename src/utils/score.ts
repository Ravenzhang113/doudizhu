import type { Game, Round } from '../types/game'

export function getTotalScore(game: Game, playerIndex: number): number {
  return game.rounds.reduce((sum, round) => sum + round.scores[playerIndex], 0)
}

export function calculateScores(
  landlordIndex: number,
  landlordScore: number,
): [number, number, number] {
  const farmerScore = -landlordScore / 2
  const scores: [number, number, number] = [0, 0, 0]
  scores[landlordIndex] = landlordScore
  for (let i = 0; i < 3; i++) {
    if (i !== landlordIndex) {
      scores[i] = farmerScore
    }
  }
  return scores
}

export function createRound(
  roundNumber: number,
  landlordIndex: number,
  landlordWon: boolean,
  landlordScore: number,
): Round {
  return {
    roundNumber,
    landlordIndex,
    bidScore: 1,
    landlordWon,
    landlordScore,
    scores: calculateScores(landlordIndex, landlordScore),
    createdAt: new Date().toISOString(),
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function formatScore(score: number): string {
  return score > 0 ? `+${score}` : `${score}`
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}
