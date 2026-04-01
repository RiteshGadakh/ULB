import { EmptyResponse, ResponseEntity } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;


// District and Taluka Location Service
export const FetchLocationInfomationService = (payload: any) => handlePostRequest<EmptyResponse>('/location-list', payload, FAMILIA_LINK_API_SERVER_URL);

// Tanda Village list Service
export const FetchTandaVillageListLocationService = (payload: any) => handlePostRequest<EmptyResponse>('/tanda/village-list', payload, FAMILIA_LINK_API_SERVER_URL);

// Tanda Store Service 
export const StoreAndUpdateTandaInformationService = (payload: any, isUpdate: Boolean) => handlePostRequest<EmptyResponse>(isUpdate ? '/tanda/update' : '/tanda/store', payload, FAMILIA_LINK_API_SERVER_URL, { headers: { 'Content-Type': 'multipart/form-data' } });

// Tanda List
export const TandaInformationListingService = (payload: any) => handlePostRequest<EmptyResponse>('/tanda/list', payload, FAMILIA_LINK_API_SERVER_URL);

// Tanda Details
export const TandaInformationDetailsService = (payload: any) => handlePostRequest<EmptyResponse>('/tanda/details', payload, FAMILIA_LINK_API_SERVER_URL);

export const FetchViewStudentEventPDFDetails = async (payload: any) => {
    try {
        const response = await FAMILIA_LINK_API_SERVER_URL.post(
            'tanda/detail-pdf',
            payload,
            { responseType: 'blob' }
        );

        return {
            code: 200,
            blob: response.data,      // <-- PDF blob returned directly
        };
    } catch (error: any) {

        return {
            code: error?.response?.status ?? 500,
            blob: null
        };
    }
};

// Excel Import
export const ImportTandaExcelService = async (payload: any) => {
    return FAMILIA_LINK_API_SERVER_URL.post(
        'tanda/tanda-list-excel',
        payload,
        {
            responseType: 'blob',
        }
    );
};
