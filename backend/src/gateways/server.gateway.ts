import {
  OnGatewayInit,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class ServerGateway implements OnGatewayInit {
  constructor() {}

  @WebSocketServer()
  protected server!: Server;

  afterInit(server: Server) {
    this.server = server;
  }
}
