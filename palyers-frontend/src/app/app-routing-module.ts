import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlayersListComponent } from './players/players-list.component';
import { PlayerDetailComponent } from './players/player-detail.component';

const routes: Routes = [
  { path: 'players', component: PlayersListComponent },
  { path: 'players/:id', component: PlayerDetailComponent },
  { path: '', redirectTo: '/players', pathMatch: 'full' }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
