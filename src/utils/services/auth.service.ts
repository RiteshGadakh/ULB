
import { LoginRequest, LoginResponse } from '@utils/dto/module/user.type';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;

export const loginService = (payload: LoginRequest) => handlePostRequest<LoginResponse>('user/login', payload, ULB_PATNA_API_SERVER_URL);
