export interface ILoginResponse {
    accessToken: string
    refreshToken?: string
}

export interface IResponse {
    message: string
}

export interface IJwtPayload {
    id: number
}