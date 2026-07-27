import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Game {
  name: string;
  genre: string;
  badge: string;
  rating: string;
  description: string;
  vibe: string;
  accent: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'GameHub';
  heroTitle = 'Play your next favorite game';
  heroSubtitle = 'Discover arcade, strategy, and puzzle experiences in one lively lounge built for instant fun.';
  stats = [
    { value: '120+', label: 'live rooms' },
    { value: '4.8/5', label: 'player rating' },
    { value: '24/7', label: 'action' }
  ];
  quickModes = ['Solo challenge', 'Co-op night', 'Speed run'];
  featuredGames: Game[] = [
    {
      name: 'Neon Drift',
      genre: 'Arcade',
      badge: 'Trending',
      rating: '4.8',
      description: 'Race through glowing city streets and outplay rivals in fast, reflex-heavy rounds.',
      vibe: 'A slick arcade sprint with instant matchups and bold visuals.',
      accent: 'linear-gradient(135deg, #ff4d6d, #ff8e3c)'
    },
    {
      name: 'Skyforge Quest',
      genre: 'Adventure',
      badge: 'New',
      rating: '4.6',
      description: 'Explore floating ruins, gather relics, and solve ancient puzzles under the clouds.',
      vibe: 'A dreamy campaign perfect for relaxed but rewarding play sessions.',
      accent: 'linear-gradient(135deg, #2d6cdf, #5fe2ff)'
    },
    {
      name: 'Puzzle Royale',
      genre: 'Strategy',
      badge: 'Classic',
      rating: '4.9',
      description: 'Outsmart opponents in a rapid-fire battle of logic, timing, and clever combos.',
      vibe: 'A brainy contest that turns every round into a tactical showdown.',
      accent: 'linear-gradient(135deg, #7c4dff, #c084fc)'
    }
  ];

  selectedGame: Game = this.featuredGames[0];

  selectGame(game: Game): void {
    this.selectedGame = game;
  }
}
