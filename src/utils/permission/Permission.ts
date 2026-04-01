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
            {
                id: 8,
                name: "Tanda New Form",
                menu_id: 0,
                slug: "applicationadd-samiti-survey",
                url: "/admin/add-samiti-survey",
                menu_order: 1,
                is_navigation: 1,
                icon: "InsertDriveFileOutlined",
                permissions: ["view-add-samiti-survey"],
                sub_menus: null
            },
            {
                id: 1,
                name: "Samiti Survey List",
                menu_id: 0,
                slug: "application",
                url: "/admin/samiti-survey-list",
                menu_order: 1,
                is_navigation: 1,
                icon: "FormatListBulletedOutlined",
                permissions: ["view-committee-members"],
                sub_menus: null
            },
            {
                "id": 2,
                "name": "Users",
                "menu_id": 0,
                "slug": "registered_users",
                "url": "/admin/users",
                "menu_order": 2,
                "is_navigation": 1,
                "icon": "PeopleAltOutlined",
                "permissions": ["view-registered-users"],
                "sub_menus": null
            }
        ],
        "sidemenu": []
    },
    'district_officer': {
        "roles": [
            {
                "id": 2,
                "name": "District Officer",
                "slug": "district_officer"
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
            {
                id: 1,
                name: "Samiti Survey List",
                menu_id: 0,
                slug: "application",
                url: "/admin/samiti-survey-list",
                menu_order: 1,
                is_navigation: 1,
                icon: "HolidayVillageOutlined",
                permissions: ["view-committee-members"],
                sub_menus: null
            },
            // {
            //     "id": 2,
            //     "name": "Users",
            //     "menu_id": 0,
            //     "slug": "registered_users",
            //     "url": "/admin/users",
            //     "menu_order": 2,
            //     "is_navigation": 1,
            //     "icon": "PeopleAltOutlined",
            //     "permissions": ["view-registered-users"],
            //     "sub_menus": null
            // }
        ],
        "sidemenu": []
    },
    'division_officer': {
        "roles": [
            {
                "id": 2,
                "name": "Division Officer",
                "slug": "division_officer"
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
            {
                id: 1,
                name: "Samiti Survey List",
                menu_id: 0,
                slug: "application",
                url: "/admin/samiti-survey-list",
                menu_order: 1,
                is_navigation: 1,
                icon: "HolidayVillageOutlined",
                permissions: ["view-committee-members"],
                sub_menus: null
            },
            // {
            //     "id": 2,
            //     "name": "Users",
            //     "menu_id": 0,
            //     "slug": "registered_users",
            //     "url": "/admin/users",
            //     "menu_order": 2,
            //     "is_navigation": 1,
            //     "icon": "PeopleAltOutlined",
            //     "permissions": ["view-registered-users"],
            //     "sub_menus": null
            // }
        ],
        "sidemenu": []
    },
    'village_officer': {
        "roles": [
            {
                "id": 2,
                "name": "Village Officer",
                "slug": "village_officer"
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
            {
                id: 1,
                name: "Samiti Survey List",
                menu_id: 0,
                slug: "application",
                url: "/admin/samiti-survey-list",
                menu_order: 1,
                is_navigation: 1,
                icon: "HolidayVillageOutlined",
                permissions: ["view-committee-members"],
                sub_menus: null
            },
            // {
            //     "id": 2,
            //     "name": "Users",
            //     "menu_id": 0,
            //     "slug": "registered_users",
            //     "url": "/admin/users",
            //     "menu_order": 2,
            //     "is_navigation": 1,
            //     "icon": "PeopleAltOutlined",
            //     "permissions": ["view-registered-users"],
            //     "sub_menus": null
            // }
        ],
        "sidemenu": []
    },
    'taluka_officer': {
        "roles": [
            {
                "id": 3,
                "name": "Taluka Officer",
                "slug": "taluka_officer"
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
            {
                id: 1,
                name: "Samiti Survey List",
                menu_id: 0,
                slug: "application",
                url: "/admin/samiti-survey-list",
                menu_order: 1,
                is_navigation: 1,
                icon: "HolidayVillageOutlined",
                permissions: ["view-committee-members"],
                sub_menus: null
            },
            // {
            //     "id": 2,
            //     "name": "Users",
            //     "menu_id": 0,
            //     "slug": "registered_users",
            //     "url": "/admin/users",
            //     "menu_order": 2,
            //     "is_navigation": 1,
            //     "icon": "PeopleAltOutlined",
            //     "permissions": ["view-registered-users"],
            //     "sub_menus": null
            // }
        ],
        "sidemenu": []
    },
};
