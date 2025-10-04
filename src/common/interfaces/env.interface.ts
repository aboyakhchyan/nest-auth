export interface IEnv {
  api: IApi;
  db: IDatabase;
  mongo: IMongo;
  client: IClient;
  jwt: IJwt;
  redis: IRedis;
  cookie: ICookie;
  nodeEnv: string;

}

export interface IMongo {
  uri: string
  name: string
}

export interface IApi {
  port: number;
  host: string;
  prefix: string;
}

export interface IJwt {
  access: string;
  accessTtl: number;
  refresh: string;
  refreshTtl: number;
}

export interface IDatabase {
  host: string;
  port: number;
  name: string;
  password: string;
  user: string;
}

export interface IRedis {
  port: number;
  host: string;
}

export interface IClient {
  uri: string;
}

export interface ISMTP {
  user: string;
  pass: string;
  port: string;
  host: string;
}

export interface ICookie {
  domain: string;
}
