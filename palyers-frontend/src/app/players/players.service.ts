import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Player {
  id: number;
  name: string;
  imgURL: string;
  info: string;
}

@Injectable({
  providedIn: 'root'
})
export class PlayersService {
  private readonly apiUrl = 'http://localhost:3000/players';

  constructor(private readonly http: HttpClient) {}

  fetchPlayers(name?: string): Observable<Player[]> {
    const url = name ? `${this.apiUrl}?name=${encodeURIComponent(name)}` : this.apiUrl;
    return this.http.get<Player[]>(url);
  }

  fetchPlayer(id: number): Observable<Player> {
    return this.http.get<Player>(`${this.apiUrl}/${id}`);
  }

  createPlayer(player: Omit<Player, 'id'>): Observable<Player> {
    return this.http.post<Player>(this.apiUrl, player);
  }

  updatePlayer(id: number, player: Partial<Omit<Player, 'id'>>): Observable<Player> {
    return this.http.patch<Player>(`${this.apiUrl}/${id}`, player);
  }

  deletePlayer(id: number): Observable<Player> {
    return this.http.delete<Player>(`${this.apiUrl}/${id}`);
  }
}
