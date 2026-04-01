export interface ListResponseType<T> {
    data: Array<T>
    filter_count: number
    total_count: number
}

export interface APIServerResponse<T> {
    StatusCode: number;
    Message: string;
    DevMessage: string | null;
    Body: T;
}

export interface ApiResponse<T> {
    code: number;
    message: string;
    data: T | null;
}

export class ResponseEntity<T> {
    code!: number;
    message!: string;
    data!: T | null;

    success(data: T, code?: number, message?: string): ApiResponse<T> {
        this.code = code ?? 200;
        this.message = message ?? '';
        this.data = data;
        return this.getResponse()
    }

    error(code: number, message: string, data?: T | null): ApiResponse<T> {
        this.code = code;
        this.message = message;
        this.data = data ?? null;
        return this.getResponse()
    }

    getResponse(): ApiResponse<T> {
        return {
            code: this.code,
            message: this.message,
            data: this.data,
        };
    }
}

export interface HeadCell {
    id: string;
    label?: string;
    disablePadding?: boolean;
    numeric?: boolean;
    width?: number | string;
    isSticky?: {
        position: "left" | "right";
        positionStart: string;
        zIndex: number;
    };
}

export type EmptyPayload = Record<string, never>;
export type EmptyResponse = Record<string, never>;

export interface TabPanelProps {
    children?: React.ReactNode;
    value: number;
    index: number;
    [key: string]: any;
}

export interface TandaData {
    tanda_name: string;
    taluka: string;
    district: string;
    male_population: string;
    female_population: string;
    boy_population: string;
    girl_population: string;
    other_population: string;
    population_total: string;
    male_population_2026: string;
    female_population_2026: string;
    boy_population_2026: string;
    girl_population_2026: string;
    other_population_2026: string;
    population_total_2026: string;
    grampanchayat_name: string;
    is_land_available: string;
    has_mathoshri_proposal: string;
    land_type: string;
    land_area: string;
    has_own_building: string;
    gp_building_repair: string;
    gp_building_proposal:string;
    is_gp_building :string;
    is_gp_building_condition:string;
    population_as_per_gr:string;
    submitted_gp_proposal:string;
    proposal_submitted_authorities:string;
    has_separate_gp_for_tanda: string;
    eligible_as_revenue: string;
    proposal_submitted: string;
    resolution_date: string;
    submission_date: string;
    concerned_officer: string;
    proposal: string;
    tanda_total_houses: string;
    total_housing_scheme_info: string;
    approved_houses: string;
    remaining_houses: string;

    tanda_total_houses_obc: string;
    total_housing_scheme_info_obc:string
    approved_houses_obc: string;
    remaining_houses_obc:string;

    tanda_samiti?: any[];
    tanda_facilities?: any;
    tanda_key_persons?: any[];
    tanda_development_works?: any;
    information_collection_committee?: any;
}

// --------- TANDa TYPES ---------

export interface FacilityDevelopmentWork {
    id: number;
    uuid: string;
    work_name: string;
    work_status: string;
    work_type: string;
    fund: string;
    department: string;
}

export interface ReligiousPlace {
    id: number;
    uuid: string;
    tanda_id: number;
    place_name: string;
    is_land_available: string;
    land_type: string;
    land_area: string;
    has_proposal_submitted: string;
    fund: string;
    trustee_name: string;
    contact_number : string;
    darja : string;
}

export interface TandaFacility {
    id: number;
    uuid: string;
    has_primary_secondary_school: string;
    school_name: string;
    school_type: string;
    school_village_name: string;
    school_management: string;
    school_distance: string;
    headmaster_name: string;
    school_contact_no: string;

    has_higher_secondary_school:string;
    college_name: string;
    college_village_name: string;
    principal_name: string;
    college_contact_no: string;
    college_distance: string;

    has_milk_collection_center: string;
    milk_collection_name: string;
    milk_village_name : string;
    milk_center_distance : string;
    milk_owner_name: string;
    milk_contact_no: string;
    milk_capacity: string;

    has_goshala: string;
    gaushala_name: string;
    gaushala_owner_name: string;
    gaushala_contact_no: string;
    gaushala_establishment: string;
    gaushala_livestock: string;
    gaushala_distance : string;
    gaushala_village_name : string;

    has_ration_shop: string;
    ration_shop_name: string;
    ration_owner_name: string;
    ration_contact_no: string;
    no_of_card_holders: string;
    ration_village_name: string;
    ration_distance: string;

    has_fpo: string;
    fpo_name: string;
    fpo_village_name: string;
    fpo_distance: string;
    fpo_director_name: string;
    fpo_contact_no: string;
    fpo_member_count: string;
    fpo_detail: string;

    has_arogya_kendra: string;
    health_village_name: string;
    health_distance: string;
    health_officer_name: string;
    health_contact_no: string;
    nurse_name : string;
    nurse_contact_no : string;

    has_veterinary_center: string;
    veterinary_village_name: string;
    veterinary_distance: string;
    veterinary_officer_name: string;
    veterinary_contact_no: string;
    shipai_name : string;
    shipai_contact_no : string;

    has_medical_shop: string;
    medical_name: string;
    medical_distance: string;
    medical_owner_name: string;
    medical_contact_no: string;
    medical_village_name: string;

    has_bus_service: string;
    total_live_stock: string;

    has_regular_electricity: string;
    vayarman_name : string;
    vayarman_number : string;
    electricity_issue_reason : string;
    load_shedding_hours : string;

    has_regular_water: string;
    has_regular_bus_service : string;
    has_religious_or_community_place:string;

    development_works: FacilityDevelopmentWork[];
    religious_place: ReligiousPlace[];
}
export interface BhajaniMandalMember {
    id: number;
    uuid: string;
    tanda_id: number;
    name: string;
    member_count: string;
    member_name: string;
    contact_no: string;
    correspondence_address: string;
}

export interface TandaDevelopment {
    id: number;
    uuid: string;

    // Cremation Ground
    has_cremation_ground: string;
    cremation_village_name: string;
    cremation_distance: string;
    cremation_area_available: string;
    cremation_area_type: string;
    cremation_area: string;
    cremation_approach_road: string;

    // Community Hall
    has_community_hall: string;
    hall_name: string;
    hall_distance: string;
    hall_area_available: string;
    hall_area_type: string;
    hall_area: string;

    // Anganwadi
    has_anganwadi: string;
    anganwadi_village_name: string;
    anganwadi_distance: string;
    anganwadi_area_available: string;
    anganwadi_area_type: string;
    anganwadi_area: string;

    // Other facilities
    has_school_room: string;
    has_water_supply_scheme: string;
    has_gym: string;
    has_library: string;
    library_village_name: string;
    library_area_available: string;
    library_area_type: string;
    library_area: string;
    has_bus_stand: string;
    has_playground: string;
    has_roads: string;
    has_drainage: string;
    other_facilities: string;

    // Bhajani Mandal
    has_bhajani_mandal: string;
    bhajani_mandal_details: string;
    bhajani_mandal: BhajaniMandalMember[];

    // Saint/Writer
    has_saint_or_writer: string;
    saint_or_writer_details: string;

    // Self-Help Group
    has_bachat_gat: string;
    bachat_gat_details: string;

    // Miscellaneous
    has_underground_drainage: string;
    main_road_condition_proper: string;
}


export interface TandaMember {
    id: number;
    uuid: string;
    name?: string;
    designation?: string;
    mobile_no?: string;
    file_path?: string;
}

export interface Tanda {
    id: number;
    uuid: string;
     // Location
     tanda_name: string;
     taluka_id?: number;
     taluka_name: string;
     district_id?: number;
     district_name: string;
 
     // Population_2011
     male_population: number;
     female_population: number;
     boy_population: number;
     girl_population: number;
     other_population: number;
     total_population: number;

     // Population_2026
     male_population_2026: number;
     female_population_2026: number;
     boy_population_2026: number;
     girl_population_2026: number;
     other_population_2026: number;
     total_population_2026: number;
 
     // Gram Panchayat & Land
     gram_panchayat_id?: number;
     gram_panchayat_name: string;
     has_gram_panchayat_building: string;
     is_land_available: string;
     land_type?: string;
     land_area?: string;
     gp_building_repair: string;
    gp_building_proposal:string;
    is_gp_building :string;
    is_gp_building_condition:string;
    population_as_per_gr:string;
    submitted_gp_proposal:string;
    proposal_submitted_authorities:string;
 
     // Proposal related
     has_matoshri_proposal: string;
     is_independent_gram_panchayat: string;
     is_eligible_as_per_norms:string;
     is_proposal_submitted_to_department:string;
     proposal?: string;
 
     // Dates & Officer
     resolution_date?: string;
     submission_date?: string;
     concerned_officer?: string;
 
     // Housing
     tanda_total_houses: number;
     total_housing_scheme_info?: string;
     approved_houses: number;
     remaining_houses: number;

    tanda_total_houses_obc: number;
    total_housing_scheme_info_obc:string
    approved_houses_obc: number;
    remaining_houses_obc:number

    tanda_facility: TandaFacility[];
    tanda_development_works: TandaDevelopment[];
    tanda_samiti: TandaMember[];
    tanda_important_persons: TandaMember[];
    information_collection_committee_member: TandaMember[];
    government_appointed_member: TandaMember[];
    administrative_member: TandaMember[];
}