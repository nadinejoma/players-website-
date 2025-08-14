import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlayersService, Player } from './players.service';

@Component({
  selector: 'app-player-detail',
  templateUrl: './player-detail.component.html',
  styleUrls: ['./player-detail.component.scss'],
  standalone: false
})
export class PlayerDetailComponent implements OnInit {
  private readonly playersService = inject(PlayersService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly player = signal<Player | null>(null);
  readonly isLoading = signal<boolean>(true);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      if (id) {
        this.loadPlayer(id);
      } else {
        this.errorMessage.set('Invalid player ID');
        this.isLoading.set(false);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/players']);
  }

  private loadPlayer(id: number): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.playersService.fetchPlayer(id).subscribe({
      next: (player: Player) => {
        this.player.set(player);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Player not found');
        this.isLoading.set(false);
      }
    });
  }
}
