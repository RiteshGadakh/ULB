import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;

export const DeleteItemService = async ( endpoint: string, payload: any ) => { return handlePostRequest(endpoint, payload, FAMILIA_LINK_API_SERVER_URL); };


export const OfficerMasterListService = (payload: any) => handlePostRequest<any>('', payload, FAMILIA_LINK_API_SERVER_URL);

export const CommentMasterListService = (payload: any) => handlePostRequest<any>('', payload, FAMILIA_LINK_API_SERVER_URL);
// master/comment/list

