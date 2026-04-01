import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { CommitteeMemberFilter, CommitteeMemberResponse } from '@utils/dto/module/commitee-member.type';

const { FAMILIA_LINK_API_SERVER_URL } = ClientsAxios;

export const CommityMemberListService = (payload: CommitteeMemberFilter) => handlePostRequest<CommitteeMemberResponse>('commitee/list-post', payload, FAMILIA_LINK_API_SERVER_URL);
export const StoreCommityMemberService = (payload: any, isUpdate: boolean) => handlePostRequest<EmptyResponse>(isUpdate ? 'commitee/update-post' : 'commitee/create-post', payload, FAMILIA_LINK_API_SERVER_URL, { headers: { 'Content-Type': 'multipart/form-data' } });

export const StoreCommityMemberPerspectiveService = (payload: any) => handlePostRequest<EmptyResponse>('commitee/update-perspective', payload, FAMILIA_LINK_API_SERVER_URL);
export const DeleteCommitteeMemberservice = (payload: any) => handlePostRequest<EmptyResponse>('commitee/delete-post', payload, FAMILIA_LINK_API_SERVER_URL);

