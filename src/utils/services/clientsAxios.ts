import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig, type AxiosResponse, } from 'axios';
import store from '@redux/store';
import { BaseUrls } from '../base-urls';
import type { BaseUrlKey } from '../base-urls';

type ClientsAxiosType = Record<BaseUrlKey, AxiosInstance>;

const ClientsAxios = {} as ClientsAxiosType;

(Object.keys(BaseUrls) as BaseUrlKey[]).forEach((baseKey) => {
    const instance = axios.create({ baseURL: BaseUrls[baseKey].url });
    setupAxiosInterceptors(instance);
    ClientsAxios[baseKey] = instance;
});

export function setupAxiosInterceptors(instance: AxiosInstance): void {
    instance.interceptors.request.use(onRequest, onRequestError);
    instance.interceptors.response.use(onResponse, onResponseError);
}

function onRequest(request: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    const { authUser } = store.getState();
    if (request.headers && typeof request.headers.set === 'function') {
        request.headers.set('Authorization', authUser?.Token ?? '');
        request.headers.set('Accept', 'application/json');
        request.headers.set('User-Agent', 'webagent');
        if (!request.headers.has('Content-Type')) {
            request.headers.set('Content-Type', 'application/json');
        }
    }
    return request;
}

function onRequestError(error: AxiosError): Promise<Error> {
    console.error('[Request Error]', error);
    return Promise.reject(new Error(error.message || 'Request failed'));
}

function onResponse(response: AxiosResponse): AxiosResponse {
    return response;
}

function onResponseError(error: AxiosError<any>): Promise<Error> {
    console.error('[Response Error]', error);
    const status = error.response?.status;
    if (status === 401) {
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = '/auth/logout';
        return Promise.reject(new Error('Unauthorized. Redirecting to login.'));
    }
    const message = error.response?.data?.message || 'Something went wrong';
    return Promise.reject(new Error(message));
}

export default ClientsAxios;
