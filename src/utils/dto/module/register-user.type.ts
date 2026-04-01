export interface UserFilterParams {
    limit: number;
    offset: number;
    is_active?:boolean | null;
    name: string;
    user_type: number;
    status:string;
    email: string;
    mobile: string;
    taluka_id?:any;
    district_id?:any;
    search: string;
    employee_code: string;
}

export interface RoleInfo {
    role_id: number;
    role_name: string;
}

export interface Member {
    id: number;
    uuid: string;
    name: string;
    mobile_no: string;
    email: string;
    address: string;
    district: string;
    taluka: string;
    pincode: number;
    designation: string;
    bio: string;
    resident_no: string;
    city_id: number;
    city_name: string;
    state_id: number;
    state_name: string;
    relation: string;
    profile_attachement: string;
}
export interface UserRole {
    role_id: number;
    role_name: string;
}

export interface UserDetails {
    id: number;
    uuid: string;
    name: string;
    comment:string;
    email: string;
    mobile: string;
    designation: string;
    address: string;

    division_id: number;
    division: string;
    
    taluka_id: number;
    taluka: string;

    district_id: number;
    district: string;

    user_type_id: number;
    user_type: "admin" | "district_officer" | "taluka_officer" ;

    is_active: boolean;
    status: "pending" | "approved" | "rejected";

    created_by_id: number;
    created_by: string;

    updated_by_id: number;
    updated_by: string;

    roles: UserRole[];
}
export interface UserDetailsResponse {
    data: UserDetails[];
    filter_count: number;
    total_count: number;
}

export interface CommunityUserApprovalRequest {
    id: number;
    status: "approved" | "rejected";  // include "completed" if your API uses it
    comment: string;
}

export interface UserTypeItem {
    id: number;
    uuid: string;
    lable: string;          // keeping your API spelling: lable
    user_type: any;
    created_at: string;
    updated_at: string;
}

export interface UserTypeResponse {
    data: UserTypeItem[];
    filter_count: number;
    total_count: number;
}