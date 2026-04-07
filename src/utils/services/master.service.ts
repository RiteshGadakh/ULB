import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { Payload } from '@pages/admin/master/comment/CommentMasterList';
import { CommentResponse } from '@utils/dto/module/master.type';

const { ULA_PATNA_API_SERVER_URL } = ClientsAxios;

export const DeleteItemService = async ( endpoint: string, payload: any ) => { return handlePostRequest(endpoint, payload, ULA_PATNA_API_SERVER_URL); };


export const OfficerMasterListService = (payload: any) => handlePostRequest<any>('master/officer/list', payload, ULA_PATNA_API_SERVER_URL);
export const OfficerMasterCreateService = (payload: any) => handlePostRequest<any>('master/officer/create', payload, ULA_PATNA_API_SERVER_URL);
export const OfficerMasterUpdateService = (payload: any) => handlePostRequest<any>('master/officer/update', payload, ULA_PATNA_API_SERVER_URL);
export const OfficerMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/officer/delete', payload, ULA_PATNA_API_SERVER_URL);

export const CommentMasterListService = (payload: Payload) => handlePostRequest<CommentResponse>('master/comment/list', payload, ULA_PATNA_API_SERVER_URL);
export const CommentMasterCreateService = (payload: Payload) => handlePostRequest<any>('master/comment/create', payload, ULA_PATNA_API_SERVER_URL);
export const CommentMasterUpdateService = (payload: Payload) => handlePostRequest<any>('master/comment/update', payload, ULA_PATNA_API_SERVER_URL);
export const CommentMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/comment/delete', payload, ULA_PATNA_API_SERVER_URL);

export const VehicalMasterListService = (payload: any) => handlePostRequest<any>('master/vehicle/list', payload, ULA_PATNA_API_SERVER_URL);
export const VehicalMasterCreateService = (payload: any) => handlePostRequest<any>('master/vehicle/create', payload, ULA_PATNA_API_SERVER_URL);
export const VehicalMasterUpdateService = (payload: any) => handlePostRequest<any>('master/vehicle/update', payload, ULA_PATNA_API_SERVER_URL);
export const VehicalMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/vehicle/delete', payload, ULA_PATNA_API_SERVER_URL);

export const WaterTankListService = (payload: any) => handlePostRequest<any>('master/water-tank/list', payload, ULA_PATNA_API_SERVER_URL);
export const WaterTankCreateService = (payload: any) => handlePostRequest<any>('master/water-tank/create', payload, ULA_PATNA_API_SERVER_URL);       
export const WaterTankUpdateService = (payload: any) => handlePostRequest<any>('master/water-tank/update', payload, ULA_PATNA_API_SERVER_URL);
export const WaterTankDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/water-tank/delete', payload, ULA_PATNA_API_SERVER_URL);

export const PowerPumpListService = (payload: any) => handlePostRequest<any>('master/power-pump/list', payload, ULA_PATNA_API_SERVER_URL);
export const PowerPumpCreateService = (payload: any) => handlePostRequest<any>('master/power-pump/create', payload, ULA_PATNA_API_SERVER_URL);
export const PowerPumpUpdateService = (payload: any) => handlePostRequest<any>('master/power-pump/update', payload, ULA_PATNA_API_SERVER_URL);
export const PowerPumpDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/power-pump/delete', payload, ULA_PATNA_API_SERVER_URL);