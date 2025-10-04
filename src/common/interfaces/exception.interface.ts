export interface IException {
  message: string;
  error: string;
  statusCode: number;
}


export interface IExeptionResponse extends IException {
   timestamp: string
   path: string
}