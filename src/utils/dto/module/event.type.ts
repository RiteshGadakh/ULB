export interface EventDetails {
    id: number;
    uuid: string;
    event_name: string;
    event_description: string;
    event_date: string; // ISO date string
    event_time: string;
    venue: string;
    latitude: string;
    longitude: string;
    status: string;
    banner_photo: string;
    created_by: number;
    created_by_name: string;
    attendance_count: number;
    created_at: string;
    updated_at: string;
    is_attend: string;
}

export interface Guest {
    id: number;
    event_id: number;
    guest_name: string;
    guest_details: string;
}

export interface PhotoGalleryItem {
    id: number;
    event_id: number;
    photo_file: string;
}

export interface EventData {
    event: EventDetails;
    guests: Guest[];
    photo_gallery: PhotoGalleryItem[];
}

export interface EventListResponse {
    data: EventData[];
    filter_count: number;
    total_count: number;
}

export interface EventFilterParams {
    limit: number;        // pagination limit
    offset: number;       // pagination offset
    search?: string;      // optional search text
    type?: string;        // event type (if applicable)
    start_date?: string;  // ISO date (optional)
    end_date?: string;    // ISO date (optional)
    status?:string;
}

export interface EventApiResponse {
    event: EventData;
}
export interface EventGalleryItem {
    id: number;
    event_id: number;
    photo_file_path: string;
    file_type: string;
    created_at: string;
}
export interface EventGalleryResponse {
    data: EventGalleryItem[];
    filter_count: number;
    total_count: number;
}