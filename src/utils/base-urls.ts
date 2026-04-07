const isLive = import.meta.env.VITE_IS_LIVE === '1';

export type BaseUrlKey = 'ULB_PATNA_API_SERVER_URL' | 'S3_BUCKET_CDN_URL';

export type BaseUrlEntry = {
    url: string;
    config?: Record<string, any>;
};

export const BaseUrls: Record<BaseUrlKey, BaseUrlEntry> = {
    ULB_PATNA_API_SERVER_URL: { url: isLive ? import.meta.env.VITE_API_BASE_URL_LIVE : import.meta.env.VITE_API_BASE_URL_UAT },
    S3_BUCKET_CDN_URL: { url: isLive ? import.meta.env.VITE_S3_BUCKET_URL_LIVE : import.meta.env.VITE_S3_BUCKET_URL_UAT },
};
