export interface CommitteeMember {
    id: number;
    user_id: number;
    name: string;
    post: string[];                 // Array of posts
    attachment: string;             // Image/File path
    contact_number: string;
    start_date: string;             // ISO date string
    end_date: string;               // ISO date string
    status: string;
    perspective: string;
    created_at: string;             // ISO date
    updated_at: string;             // ISO date
    created_by: number;
    updated_by: number;
}

export interface CommitteeMemberResponse {
    data: CommitteeMember[];
    total: number;
}

export type CommitteeStatus = "present" | "past" | "future" | "";

export interface CommitteeMemberFilter {
    limit: number;
    offset: number;
    search?: string;
    status?: CommitteeStatus | string;
    user_id?: number;
    from_date?: string;
    to_date?: string;
}

export interface MemberFormValues {
    user_id: number;         // or number if you convert before submit
    name: string;
    post: string[];          // multi-select (array of strings)
    contact_number: string;
    start_date: string;      // YYYY-MM-DD
    end_date: string;        // YYYY-MM-DD
    status: string;          // "present" | "past" | "" etc.
    attachment: File | null; // file upload
}