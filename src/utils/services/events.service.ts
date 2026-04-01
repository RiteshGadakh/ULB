import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { EventApiResponse, EventFilterParams, EventGalleryResponse, EventListResponse, PhotoGalleryItem } from '@utils/dto/module/event.type';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;

export const GetEventListService = (payload: EventFilterParams) => handlePostRequest<EventListResponse>('Event/listing', payload, FAMILIA_LINK_API_SERVER_URL);

export const StoreEventService = (payload: any) => handlePostRequest<EmptyResponse>('Event/create', payload, FAMILIA_LINK_API_SERVER_URL, { headers: { 'Content-Type': 'multipart/form-data' } });

export const GetEventDetailSerivce = (payload: { uuid: string }) => handlePostRequest<EventApiResponse>('Event/details', payload, FAMILIA_LINK_API_SERVER_URL);

export const StoreEventMediaService = (payload: any) => handlePostRequest<EmptyResponse>('Event/media-gallery', payload, FAMILIA_LINK_API_SERVER_URL, { headers: { 'Content-Type': 'multipart/form-data' } });

export const GetEventMediaService = (payload: { event_id: number }) => handlePostRequest<EventGalleryResponse>('Event/media-gallery/list', payload, FAMILIA_LINK_API_SERVER_URL);

export const UpdateEventStatusService = (payload: { id: number, status: 'publish' | 'unpublish' }) => handlePostRequest<EmptyResponse>('Event/status-update', payload, FAMILIA_LINK_API_SERVER_URL);



