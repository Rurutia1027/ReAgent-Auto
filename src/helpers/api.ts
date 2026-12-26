import { expect, type APIRequestContext, type APIResponse } from "@playwright/test"; 

export type ApiResult<T> = {
    code: string; 
    data: T; 
    message: string | null; 
    requestId: string | null; 
    success: boolean; 
}; 

export type LoginData = {
    userId: string; 
    role: string; 
    token: string; 
    avatar: string | null; 
}; 

export type CurrentUserData = {
    userId: string; 
    username: string; 
    role: string; 
    avatar: string | null; 
}; 

export async function readResult<T>(response: APIResponse): Promise<ApiResult<T>> {
    expect(response.ok()).toBeTruthy(); 
    return (await response.json()) as ApiResult<T>; 
}; 

export async function loginByApi(
    request: APIRequestContext, 
    username: string, 
    password: string,  
) {
    const response = await request.post("auth/login", {
        data: { username, password}
    }); 
    return readResult<LoginData>(response);  
}