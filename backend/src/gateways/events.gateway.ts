import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
} from '@nestjs/websockets';
import { ServerGateway } from './server.gateway';
import { Server } from 'socket.io';
import { Injectable } from '@nestjs/common';

@Injectable()
export class EventsGateway extends ServerGateway {
  constructor() {
    super();
  }

  override afterInit(server: Server): void {
    super.afterInit(server);
  }

  @SubscribeMessage('message')
  async handleEvent(
    @ConnectedSocket() client: any,
    @MessageBody() data: string,
  ): Promise<string> {
    console.log((await this.server.fetchSockets()).map((item) => item.id));
    console.log('firs');
    return data;
  }
}
