export interface User {
    id: number;
    uuid: string;
    name: string;
    email: string;
    mobile: string;
    designation: string;
    password?: string; // optional / usually not sent
    user_type: "admin" | "district_officer" | "taluka_officer" | "village_officer";
    user_type_id: number;
    is_active: boolean;
    status: 'approved' | 'pending' | 'rejected';
    address: string;
    taluka_id: number;
    taluka_name: string;
    district_id: number;
    district_name: string;
    created_at: string; // ISO datetime
    updated_at: string; // ISO datetime
}

export type LoginResponse = {
    Token: string | null;
    ExpiresAt: string | null;
    User: User | null;
}
export type LoginRequest = {
    username: string;
    password: string;
}