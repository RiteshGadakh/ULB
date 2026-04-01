export interface Role {
    id: number;
    name: string;
    slug: string;
}

// Represents a submenu item
export interface SubMenu {
    id: number;
    name: string;
    slug: string;
    url: string;
    icon: string;
    menu_order: number;
    is_navigation: number;
    permissions: string[];
}

// Represents a top-level menu item
export interface Menu {
    id: number;
    name: string;
    slug: string;
    url: string;
    menu_order: number;
    is_navigation: number;
    icon: string;
    permissions: string[];
    menu_id?: number; // optional for subMenus
    sub_menus?: Menu[] | null; // optional for leaf menus
}



export type UserRole = "admin" | "district_officer" | "taluka_officer" | "division_officer" | "village_officer";

// Role definition
export interface RolesType {
    id: number;
    name: string;
    slug: UserRole;
}

// Menu definition
export interface MenuType {
    id: number;
    name: string;
    menu_id: number;
    slug: string;
    url: string;
    menu_order: number;
    is_navigation: number;
    icon: string;
    permissions: string[];
    sub_menus: Menu[] | null;
}

// Permission block per role
export interface RolePermission {
    roles: RolesType[];
    menus: MenuType[];
    sidemenu: MenuType[];
}

export type PermissionType = Record<UserRole, RolePermission>;


export type MenuItem = {
    id: number;
    uuid: string;
    name: string;
    slug: string;
    icon: string | null;
    parent_id: number | null;
    url: string | null;
    is_navigation: number;
    menu_order: number | string;
};

export type NavigationItem = {
    id: number;
    menu_order: number | string;
    title: string;
    is_navigation: number;
    icon: string | null;
    url: string | null;
    uuid: string;
    subMenus: NavigationItem[];
    parent_id: number | null
};
