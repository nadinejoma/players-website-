import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PlayersService, Player } from './players.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-players-list',
  templateUrl: './players-list.component.html',
  styleUrls: ['./players-list.component.scss'],
  standalone: false
})
export class PlayersListComponent implements OnInit {
  private readonly playersService = inject(PlayersService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  readonly players = signal<Player[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly showAddForm = signal<boolean>(false);

  playerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    imgURL: ['', [Validators.required]],
    info: ['', [Validators.required]]
  });

  ngOnInit(): void {
    this.loadPlayers();
  }

  viewPlayer(id: number): void {
    this.router.navigate(['/players', id]);
  }

  toggleAddForm(): void {
    this.showAddForm.set(!this.showAddForm());
  }

  createNewPlayer(): void {
    if (this.playerForm.invalid) {
      this.playerForm.markAllAsTouched();
      return;
    }

    const newPlayer = this.playerForm.value;

    this.playersService.createPlayer(newPlayer).subscribe({
      next: (createdPlayer: Player) => {
        this.playerForm.reset();
        this.showAddForm.set(false);
        this.loadPlayers();
      },
      error: (error) => {
        console.error('Failed to create player:', error);
      }
    });
  }

  private loadPlayers(): void {
    this.isLoading.set(true);
    this.playersService.fetchPlayers().subscribe({
      next: (players: Player[]) => {
        this.players.set(players);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Failed to load players:', error);
        this.isLoading.set(false);
      }
  
    });
  }
  

deletePlayer(playerId: number): void {
  this.playersService.deletePlayer(playerId).subscribe({
    next: () => {
      this.loadPlayers(); // Reload the list after deletion
    },
    error: (error) => {
      console.error('Failed to delete player:', error);
    }
  });
}
}
