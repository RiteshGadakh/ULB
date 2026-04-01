
import { LoginRequest, LoginResponse } from '@utils/dto/module/user.type';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;

export const loginService = (payload: LoginRequest) => handlePostRequest<LoginResponse>('user/login', payload, FAMILIA_LINK_API_SERVER_URL);
