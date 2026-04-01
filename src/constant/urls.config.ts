export const USER_TYPE = {
    admin: '/admin',
} as const;
export const NAVIGATE_AUTH = {
    HOME_PAGE: '/',
    AUTH: '/auth',
    LOGIN: '/login',
    LOGOUT: '/logout',
    LOGIN_PAGE: '/auth/login',
    LOGOUT_PAGE: '/auth/logout',
} as const;

export const ERROR = {
    ERROR_403: '/403',
    ERROR_404: '/404',
} as const;

export const NAVIGATE_ADMIN = {
    DASHBOARD: '/dashboard',
  
} as const;

export const NAVIGATE_ADMIN_PAGE = {
    DASHBOARD_PAGE: `${USER_TYPE.admin}${NAVIGATE_ADMIN.DASHBOARD}`,
    
} as const;

export const UserTypeWisePagesConfig: Record<keyof typeof USER_TYPE, string[]> = {
    admin: [
        
        NAVIGATE_ADMIN_PAGE.DASHBOARD_PAGE,
    ],

};
