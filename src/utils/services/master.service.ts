import { EmptyResponse } from '@utils/dto';
import ClientsAxios from './clientsAxios';
import { handlePostRequest } from './requestHandler';
import { OfficerFormValues } from '@components/dialog/masters/officer-master/CreateOfficer';
import { CommentResponse } from '@utils/dto/module/master.type';
import { Payload } from '@pages/admin/master/comment/CommentMasterList';

const { ULB_PATNA_API_SERVER_URL } = ClientsAxios;

export const DeleteItemService = async (endpoint: string, payload: any) => { return handlePostRequest(endpoint, payload, ULB_PATNA_API_SERVER_URL); };


export const OfficerMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/officer/delete', payload, ULB_PATNA_API_SERVER_URL);
export const OfficerMasterListService = (payload: any) => handlePostRequest<any>('/master/officer/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateUpdateOfficerMasterService = (payload: any, isUpdate: boolean) => handlePostRequest<any>(isUpdate ? "/master/officer/update" : '/master/officer/create', payload, ULB_PATNA_API_SERVER_URL);

export const ContractorMasterListService = (payload: any) => handlePostRequest<any>('/master/contractor-details/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateContractorMasterService = (payload: any, isUpdate: boolean) => handlePostRequest<any>(isUpdate ? "/master/contractor-details/update" : '/master/contractor-details/create', payload, ULB_PATNA_API_SERVER_URL, { headers: { "Content-Type": "multipart/form-data", }, });

export const CommentMasterListService = (payload: Payload) => handlePostRequest<CommentResponse>('master/comment/list', payload, ULB_PATNA_API_SERVER_URL);
export const CommentMasterCreateService = (payload: Payload) => handlePostRequest<any>('master/comment/create', payload, ULB_PATNA_API_SERVER_URL);
export const CommentMasterUpdateService = (payload: Payload) => handlePostRequest<any>('master/comment/update', payload, ULB_PATNA_API_SERVER_URL);
export const CommentMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/comment/delete', payload, ULB_PATNA_API_SERVER_URL);

export const VehicalMasterListService = (payload: any) => handlePostRequest<any>('master/vehicle/list', payload, ULB_PATNA_API_SERVER_URL);
export const VehicalMasterCreateService = (payload: any) => handlePostRequest<any>('master/vehicle/create', payload, ULB_PATNA_API_SERVER_URL);
export const VehicalMasterUpdateService = (payload: any) => handlePostRequest<any>('master/vehicle/update', payload, ULB_PATNA_API_SERVER_URL);
export const VehicalMasterDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/vehicle/delete', payload, ULB_PATNA_API_SERVER_URL);

export const WaterTankListService = (payload: any) => handlePostRequest<any>('master/water-tank/list', payload, ULB_PATNA_API_SERVER_URL);
export const WaterTankCreateService = (payload: any) => handlePostRequest<any>('master/water-tank/create', payload, ULB_PATNA_API_SERVER_URL);       
export const WaterTankUpdateService = (payload: any) => handlePostRequest<any>('master/water-tank/update', payload, ULB_PATNA_API_SERVER_URL);
export const WaterTankDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/water-tank/delete', payload, ULB_PATNA_API_SERVER_URL);

export const PowerPumpListService = (payload: any) => handlePostRequest<any>('master/power-pump/list', payload, ULB_PATNA_API_SERVER_URL);
export const PowerPumpCreateService = (payload: any) => handlePostRequest<any>('master/power-pump/create', payload, ULB_PATNA_API_SERVER_URL);
export const PowerPumpUpdateService = (payload: any) => handlePostRequest<any>('master/power-pump/update', payload, ULB_PATNA_API_SERVER_URL);
export const PowerPumpDeleteService = (payload: { id: number }) => handlePostRequest<any>('master/power-pump/delete', payload, ULB_PATNA_API_SERVER_URL);

export const FixedAssetListService = (payload: any) => handlePostRequest<any>('master/fixed-asset/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateFixedAssetService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/fixed-asset/update" : "/master/fixed-asset/create", payload, ULB_PATNA_API_SERVER_URL);

export const DepartmentMasterListService = (payload: any) => handlePostRequest<any>('master/department/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateDepartmentMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/department/update" : "/master/department/create", payload, ULB_PATNA_API_SERVER_URL);

export const LocationMasterListService = (payload: any) => handlePostRequest<any>('location/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateLocationMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "location/update" : "location/create", payload, ULB_PATNA_API_SERVER_URL);

export const ManpowerApprovalListService = (payload: any) => handlePostRequest<any>('/master/manpower-approval/list', payload, ULB_PATNA_API_SERVER_URL);
export const CreateManpowerApprovalMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/manpower-approval/update" : "/master/manpower-approval/create", payload, ULB_PATNA_API_SERVER_URL, { headers: { "Content-Type": "multipart/form-data", }, });

export const GrantRegisterListService = (payload: any) => handlePostRequest<any>('/master/grant-register/listing', payload, ULB_PATNA_API_SERVER_URL);
export const CreateGrantRegisterMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/grant-register/update" : "/master/grant-register/create", payload, ULB_PATNA_API_SERVER_URL, { headers: { "Content-Type": "multipart/form-data", }, });

export const ActsRulesListService = (payload: any) => handlePostRequest<any>('/master/acts-rules-pwd-sor/listing', payload, ULB_PATNA_API_SERVER_URL);
export const CreateActsRulesMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/acts-rules-pwd-sor/update" : "/master/acts-rules-pwd-sor/create", payload, ULB_PATNA_API_SERVER_URL, { headers: { "Content-Type": "multipart/form-data", }, });

export const ElectricityListService = (payload: any) => handlePostRequest<any>('/master/electricity/listing', payload, ULB_PATNA_API_SERVER_URL);
export const CreateElectricityMasterService = (payload: any, isUpdate: boolean) => handlePostRequest( isUpdate ? "/master/electricity/update" : "/master/electricity/create", payload, ULB_PATNA_API_SERVER_URL);





