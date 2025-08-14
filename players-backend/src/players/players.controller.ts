import { Controller, Get, Post,Body, Query,Param, Patch, Delete, } from '@nestjs/common';
import { PlayersService } from './players.service';

@Controller('players')
export class PlayersController {
  constructor(private playersService: PlayersService) {}

  @Get() //get /players or /players?name=cristiano
  findAll(@Query('name') name?: string) {
    return this.playersService.findAll(name);
  }

  @Get(':id') //get /players/:id
  findOne(@Param('id') id: string) {
    return this.playersService.findOne(+id);
  }

  @Post()
  create(@Body()player: { name: string; imgURL: string; info: string }) {
   return this.playersService.create(player);
  }
  @Patch(':id') //patch /players/:id
  update(@Param('id') id: string, @Body() player: { name?: string; imgURL?: string; info?: string }) {
    return this.playersService.update(+id, player);
  }
  @Delete(':id') // DELETE /users/:id
  delete(@Param('id') id: string) {
      return this.playersService.delete(+id)
  }



}
