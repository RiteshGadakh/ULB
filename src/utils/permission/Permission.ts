import { NAVIGATE_ADMIN, NAVIGATE_ADMIN_PAGE, NAVIGATE_MASTER, NAVIGATE_MASTER_PAGE } from "@constant/urls.config";
import { PermissionType } from "@utils/dto/module/roles.permission.type";

export const PermissionUsingRole: PermissionType = {
    'admin': {
        "roles": [
            {
                "id": 1,
                "name": "Admin",
                "slug": "admin"
            }
        ],
        "menus": [
            {
                id: 0,
                name: "Dashboard",
                menu_id: 0,
                slug: "dashboard",
                url: NAVIGATE_ADMIN_PAGE.DASHBOARD_PAGE,
                menu_order: 0,
                is_navigation: 1,
                icon: "DashboardOutlined",
                permissions: ["view-dashboard"],
                sub_menus: null
            },
            {
                id: 1,
                name: "Master",
                menu_id: 0,
                slug: "master",
                url: NAVIGATE_MASTER_PAGE.MASTER_PAGE,
                menu_order: 0,
                is_navigation: 1,
                icon: "Settings",
                permissions: ["view-master"],
                sub_menus: null,
            },
        ],
        "sidemenu": [
            {
                id: 1,
                name: "Master",
                menu_id: 0,
                slug: "master",
                url: NAVIGATE_MASTER_PAGE.MASTER_PAGE,
                menu_order: 0,
                is_navigation: 1,
                icon: "Settings",
                permissions: ["view-master"],
                sub_menus: null,
            },
        ]
    },
};
