import type { GenericResponse } from "../interfaces/response-interface.js"


export const defaultResponse = (
    code: number,
    message: string
): GenericResponse => {
    const status = code >= 200 && code < 300 ? 'success' : 'error';
    return{
        code,
        message,
        status
    }
}