import { Injectable } from '@nestjs/common';

export interface Player {
  id: number;
  name: string;
  imgURL: string;
  info: string;
}

@Injectable()
export class PlayersService {
  private players: Player[] = [
    {
      id: 1,
      name: 'Cristiano Ronaldo',
      imgURL:
        'https://images.performgroup.com/di/library/GOAL/fb/61/cristiano-ronaldo-real-madrid_1pfdgxah3q4io1rplb5mlct7ud.jpg',
      info: 'Portuguese professional footballer',
    },
    {
      id: 2,
      name: 'ibrahimovic',
      imgURL:
        'https://the18.com/sites/default/files/feature-images/GettyImages-1228642670.jpg',
      info: 'Swedish professional footballer',
    },
    {
      id: 3,
      name: 'Neymar Jr',
      imgURL: 'https://d.newsweek.com/en/full/1512948/neymar-brazil.jpg',
      info: 'Brazilian professional footballer',
    },
  ];

  findAll(name?: string): Player[] {
    if (name) {
      const lowerName = name.toLowerCase();
      return this.players.filter(player => player.name.toLowerCase() === lowerName);
    }
    return this.players;
  }
  
findOne(id: number) {
  const player = this.players.find(player => player.id === id)

  return player;
}
  create(player: { name: string; imgURL: string; info: string }): Player {
    const maxId = this.players.length > 0 
      ? Math.max(...this.players.map(p => p.id)) 
      : 0;
    
    const newPlayer: Player = {
      id: maxId + 1,
      ...player,
    };
    
    this.players.push(newPlayer);
    return newPlayer;
  }
  update(id: number, updatedPlayer: { name?: string; imgURL?: string; info?: string }) {
    this.players = this.players.map(player => {
      if (player.id === id) {
        return {
          ...player,         
          ...updatedPlayer, 
        };
      }
      return player;      
    });
    return this.findOne(id);  
  }
  delete(id:number)
  {
    const removedPlayer = this.findOne(id);
    this.players= this.players.filter(player => player.id !== id);
    return removedPlayer;
}}
