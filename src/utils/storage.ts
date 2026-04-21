import type { Game } from '../types/game'

const GAMES_KEY = 'doudizhu_games'
const LAST_PLAYERS_KEY = 'doudizhu_lastPlayers'

export function loadGames(): Game[] {
  try {
    const raw = localStorage.getItem(GAMES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveGames(games: Game[]): void {
  localStorage.setItem(GAMES_KEY, JSON.stringify(games))
}

export function loadGameById(id: string): Game | undefined {
  return loadGames().find(g => g.id === id)
}

export function saveGame(game: Game): void {
  const games = loadGames()
  const idx = games.findIndex(g => g.id === game.id)
  if (idx >= 0) {
    games[idx] = game
  } else {
    games.push(game)
  }
  saveGames(games)
}

export function loadLastPlayers(): string[] {
  try {
    const raw = localStorage.getItem(LAST_PLAYERS_KEY)
    return raw ? JSON.parse(raw) : ['', '', '']
  } catch {
    return ['', '', '']
  }
}

export function saveLastPlayers(names: [string, string, string]): void {
  localStorage.setItem(LAST_PLAYERS_KEY, JSON.stringify(names))
}
