export interface RetreatParticipant {
    id: number;
    first_name: string;
    last_name: string;
    photo: string;
    email: string;
    phone: string;
    birth_date: string;
    anniversary: string;
    nationality: string;
    street_address: string;
    city: string;
    state: string;
    postal_code: string;
    country: number;
    country_name: string;
    guardian_full_name: string;
    guardian_contact_no: string;
    working_status: string;
    occupation_designation: string;
    past_medical_history: string;
    food_allergies: string;
    recommended_by: string;
    language_preference: string;
    membership_rules_accepted: boolean;
    form_type: string;
    created_at: string;
    updated_at: string;
}

export interface RegistrationFormValues {
    firstName: string;
    lastName: string;
    photo: File | null;
    email: string;
    phone: string;
    birthDate: string;
    anniversary: string;
    nationality: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    guardianName: string;
    guardianContact: string;
    workStatus: string;
    occupation: string;
    medicalHistory: string;
    foodAllergy: string;
    recommendedBy: string;
    language: string;
    membership: boolean;
}

interface CaptchaData {
    captcha_image: string;
    uuid: string;
}
export interface CaptchaState {
    imageSrc: CaptchaData | null;
    captchaValue: string;
    error: string;
}

export interface RetreatRegistrationList {
    id: number;
    uuid: string;
    first_name: string;
    last_name: string;
    photo: string;
    email: string;
    phone: string;
    birth_date: string; // ISO date string
    anniversary: string; // ISO date string
    nationality: string;
    street_address: string;
    city: string;
    state: string;
    postal_code: string;
    country: number;
    country_name: string;
    guardian_full_name: string;
    guardian_contact_no: string;
    working_status: string;
    occupation_designation: string;
    past_medical_history: string;
    food_allergies: string;
    recommended_by: string;
    language_preference: string;
    membership_rules_accepted: boolean;
    form_type: "3_days_international" | "7_days_residential" | string; // adjust as needed
    created_at: string; // ISO date string
    updated_at: string; // ISO date string
}
