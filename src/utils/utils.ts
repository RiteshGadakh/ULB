import { USER_TYPE, UserTypeWisePagesConfig } from "@constant/urls.config";
import CryptoJS from 'crypto-js';
import { LoginResponse } from "./dto/module/user.type";
import { Menu, MenuItem, NavigationItem, SubMenu } from "./dto/module/roles.permission.type";
import { useMemo, useRef } from "react";

const keyHex = import.meta.env.VITE_ENCRYPTION_HEX_KEY;
const ivHex = import.meta.env.VITE_ENCRYPTION_IV_KEY;

const getEncryptionConfig = () => {
    const key = CryptoJS.enc.Utf8.parse(keyHex);
    const iv = CryptoJS.enc.Utf8.parse(ivHex);
    return { keySize: 128, iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7, key };
};

export function encryptText(plainText: any) {
    if (!plainText) return ''
    const config = getEncryptionConfig();
    let encPassword = CryptoJS.AES.encrypt(plainText, config.key, config);
    return encPassword.ciphertext.toString(CryptoJS.enc.Base64);
}

export const decryptText = (text: any): string => {
    if (!text) return '';
    const config = getEncryptionConfig(); try {
        const decrypted = CryptoJS.AES.decrypt(text, config.key, config);
        const utf8Text = decrypted.toString(CryptoJS.enc.Utf8);
        if (utf8Text) {
            return utf8Text;
        }
        try {
            return JSON.parse(text);
        } catch (jsonErr) {
            console.warn('Failed to parse as JSON:', jsonErr);
            return text;
        }
    } catch (decryptErr) {
        console.error('Decryption failed:', decryptErr);
        return text;
    }
};

export const isLoggedIn = (state: LoginResponse) => {
    const { Token, User, ExpiresAt } = state;
    return !!User && !!Token && !!ExpiresAt;
}



export const isAuthorizedPage = (userType: keyof typeof USER_TYPE, path: string) => {
    if (!UserTypeWisePagesConfig[userType]) return false;
    return UserTypeWisePagesConfig[userType].some(
        (page: any) => path === `${page}` || path === `${page}/`
    );
};
export const formatUserType = (userType?: string) => {
    if (!userType) return "";
    return userType
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
};

export function filterNavigableMenus(menuData: (Menu | null | undefined)[]): Menu[] {
    if (!Array.isArray(menuData)) return [];

    return menuData.reduce<Menu[]>((acc, item) => {
        if (
            !item ||
            item.is_navigation !== 1 ||
            !Array.isArray(item.permissions) ||
            item.permissions.length === 0
        ) {
            return acc;
        }

        let validSubMenus: SubMenu[] | null = null;

        if (Array.isArray(item.sub_menus)) {
            for (const sub of item.sub_menus) {
                if (
                    sub &&
                    sub.is_navigation === 1 &&
                    Array.isArray(sub.permissions) &&
                    sub.permissions.length > 0
                ) {
                    validSubMenus ||= []; // lazy init
                    validSubMenus.push(sub);
                }
            }
        }

        acc.push(
            validSubMenus
                ? { ...item, sub_menus: validSubMenus }
                : { ...item, sub_menus: null }
        );

        return acc;
    }, []);
}

export const formatIndianCurrency = (num: number | null) => {
    if (num === null) return '-';
    return '₹' + new Intl.NumberFormat('en-IN', {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(num);
};

export function buildNavigationHierarchy(flatList: MenuItem[]): NavigationItem[] {
    const map = new Map<number, NavigationItem>();
    const roots: NavigationItem[] = [];
    for (const item of flatList) {
        const id = Number(item.id);

        const navItem: NavigationItem = {
            id: item.id,
            title: item.name,
            icon: item.icon ?? null,
            url: item.url ?? null,
            uuid: item.uuid,
            subMenus: [],
            menu_order: item.menu_order,
            parent_id: item.parent_id,
            is_navigation: item.is_navigation ?? null,
        };

        map.set(id, navItem);
    }
    for (const item of flatList) {
        const id = Number(item.id);
        const parentId = Number(item.parent_id);

        const current = map.get(id);
        const parent = map.get(parentId);

        if (item.parent_id && parentId !== 0 && parent) {
            parent.subMenus.push(current!);
        } else {
            roots.push(current!);
        }
    }
    const sortByOrder = (items: NavigationItem[]) => {
        items.sort((a, b) => a.id - b.id);
        for (const item of items) {
            if (item.subMenus.length > 0) {
                sortByOrder(item.subMenus);
            }
        }
    };
    sortByOrder(roots);
    return roots;
}

export const useDebounce = <T extends (...args: any[]) => void>(callback: T, delay: number) => {
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    return useMemo(() => {
        return (...args: Parameters<T>) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = setTimeout(() => callback(...args), delay);
        };
    }, [callback, delay]);
};