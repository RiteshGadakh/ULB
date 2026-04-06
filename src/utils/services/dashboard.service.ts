import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;


// District and Taluka Location Service

export const fetchDashboardDataService = (payload: any) => handlePostRequest<any>('tanda/count', payload, ULB_PATNA_API_SERVER_URL);


    