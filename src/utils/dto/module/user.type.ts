export interface User {
    id: number;
    uuid: string;
    employee_code: string; 
    name: string;
    email: string;
    mobile: string;
    designation: string;
    user_type: string;
    user_type_id: number;
    location_id: number;   
    financial_year_id: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    company_id: number;
    location_name: string;
    location_address: string;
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