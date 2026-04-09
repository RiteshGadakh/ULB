import { UserDetailsResponse, CommunityUserApprovalRequest, UserFilterParams } from '@utils/dto/module/register-user.type';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { EmptyResponse } from '@utils/dto';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;

export const GetUserListService = (payload: UserFilterParams) => handlePostRequest<UserDetailsResponse>('user/list', payload, ULB_PATNA_API_SERVER_URL);

export const UpadateUserActiveStatus = (payload: { user_id: number, is_active: boolean, user_type: number }) => handlePostRequest<EmptyResponse>('user/in-active', payload, ULB_PATNA_API_SERVER_URL);

export const GetUserTypeListService = (payload: EmptyResponse) => handlePostRequest<any>('user-type/list', payload, ULB_PATNA_API_SERVER_URL);

export const UpdateCommunityUserStatusService = (payload: CommunityUserApprovalRequest) => handlePostRequest<EmptyResponse>('user/status-update', payload, ULB_PATNA_API_SERVER_URL);

export const StoreAndUpdateUserInformationService = (payload: any, isUpdate: Boolean) => handlePostRequest<EmptyResponse>(isUpdate ? 'user/update' : 'user/register', payload, ULB_PATNA_API_SERVER_URL, { headers: { 'Content-Type': 'multipart/form-data' } });

export const ChangeUserPasswordService = (payload: EmptyResponse) => handlePostRequest<any>('user/change-password', payload, ULB_PATNA_API_SERVER_URL);

export const GetLocationService = (payload: UserFilterParams) => handlePostRequest<UserDetailsResponse>('location/list', payload, ULB_PATNA_API_SERVER_URL);