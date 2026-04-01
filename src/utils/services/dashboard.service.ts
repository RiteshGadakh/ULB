import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;


// District and Taluka Location Service

export const fetchDashboardDataService = (payload: any) => handlePostRequest<any>('tanda/count', payload, FAMILIA_LINK_API_SERVER_URL);


    