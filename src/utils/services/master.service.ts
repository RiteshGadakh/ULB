import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { OfficerFormValues } from '@components/dialog/masters/officer-master/CreateOfficer';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;

export const DeleteItemService = async (endpoint: string, payload: any) => { return handlePostRequest(endpoint, payload, ULB_PATNA_API_SERVER_URL); };


export const OfficerMasterListService = (payload: any) => handlePostRequest<any>('/master/officer/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateUpdateOfficerMasterService = (payload: OfficerFormValues, isUpdate: boolean) => handlePostRequest<any>(isUpdate ? "/master/officer/update" : '/master/officer/create', payload, ULB_PATNA_API_SERVER_URL);


