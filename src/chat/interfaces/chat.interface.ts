import { IUser } from 'auth/interfaces/user.interface';

export interface IChat {
  id: number;
  name: string;
  authorId: number;
  author: IUser;
  users: IChatMember[];
}

export interface IChatMember{
  roomId: number;
  socketId: string;
  user: IUser
}
