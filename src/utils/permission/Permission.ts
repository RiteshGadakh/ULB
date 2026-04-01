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
                url: "/admin/dashboard",
                menu_order: 0,
                is_navigation: 1,
                icon: "DashboardOutlined",
                permissions: ["view-dashboard"],
                sub_menus: null
            },
        ],
        "sidemenu": []
    },
};
