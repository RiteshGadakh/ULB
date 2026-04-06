import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { ULA_PATNA_API_SERVER_URL } = ClientsAxios;

export const DeleteItemService = async ( endpoint: string, payload: any ) => { return handlePostRequest(endpoint, payload, ULA_PATNA_API_SERVER_URL); };


export const OfficerMasterListService = (payload: any) => handlePostRequest<any>('master/officer/list', payload, ULA_PATNA_API_SERVER_URL);
export const OfficerMasterCreateService = (payload: any) => handlePostRequest<any>('master/officer/create', payload, ULA_PATNA_API_SERVER_URL);

export const CommentMasterListService = (payload: any) => handlePostRequest<any>('master/comment/list', payload, ULA_PATNA_API_SERVER_URL);
export const CommentMasterCreateService = (payload: any) => handlePostRequest<any>('master/comment/create', payload, ULA_PATNA_API_SERVER_URL);

