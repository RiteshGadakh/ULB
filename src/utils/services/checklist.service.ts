import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { OfficerFormValues } from '@components/dialog/masters/officer-master/CreateOfficer';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;



export const CreateMiscChecklistService  = (payload: any, isUpdate: boolean) => handlePostRequest<any>(isUpdate ? "" : '', payload, ULB_PATNA_API_SERVER_URL);


