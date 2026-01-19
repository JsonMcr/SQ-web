import { jwtDecode } from "jwt-decode";
import AuthService from "@/api/auth-token.js";
import { PermissionService } from "@/utils/permission.js";

/**
 * 权限工具类
 */
export class PermissionHelper {
    /**
     * 从Url上获取Token，不走缓存
     * @param {string} url 页面URL
     * @returns 
     */
    static async getTokenAndParsePermissionNotStorage(url = null) {
        try {
            const token = await AuthService.getTokenByUrl(url);
            // 解析token
            const tokenInfo = jwtDecode(token);
            // 获取权限码
            const permissions = tokenInfo.permissions || 0;
            // 创建权限服务实例
            const permissionService = new PermissionService(permissions);
            return {
                token,
                tokenInfo,
                permissionService
            };
        } catch (e) {
            return {
                token: null,
                tokenInfo: null,
                permissionService: null
            };
        }
    }

    /**
     * 根据URL获取Token并解析权限码
     * @param {string} url 页面URL，不传入时自动获取当前页面URL
     * @returns {Promise<{token: string|null, tokenInfo: object|null, permissionService: PermissionService|null}>}
     *          token: token字符串，tokenInfo: 解析后的token信息，permissionService: 权限服务实例
     */
    static async getTokenAndParsePermission(url = null) {
        try {
            // 如果没有传入URL，使用当前窗口URL
            if (!url) {
                url = window.location.href;
            }

            // 获取token
            const token = await AuthService.getTokenAuto(url);

            // 如果没有token，返回null
            if (!token) {
                return {
                    token: null,
                    tokenInfo: null,
                    permissionService: null
                };
            }

            // 解析token
            const tokenInfo = jwtDecode(token);

            // 获取权限码
            const permissions = tokenInfo.permissions || 0;

            // 创建权限服务实例
            const permissionService = new PermissionService(permissions);

            return {
                token,
                tokenInfo,
                permissionService
            };
        } catch (error) {
            console.error("获取Token并解析权限失败:", error);
            return {
                token: null,
                tokenInfo: null,
                permissionService: null
            };
        }
    }

    /**
     * 根据URL获取权限服务实例（简化方法）
     * @param {string} url 页面URL，不传入时自动获取当前页面URL
     * @returns {Promise<PermissionService|null>} 权限服务实例，失败时返回null
     */
    static async getPermissionService(url = null) {
        const result = await this.getTokenAndParsePermission(url);
        return result.permissionService;
    }

    /**
     * 根据URL检查是否有权限（权限码不为0）
     * @param {string} url 页面URL，不传入时自动获取当前页面URL
     * @returns {Promise<boolean>} 有权限返回true，无权限返回false
     */
    static async checkHasPermission(url = null) {
        try {
            const result = await this.getTokenAndParsePermission(url);
            if (!result.tokenInfo) {
                return false;
            }
            const permissions = result.tokenInfo.permissions || 0;
            return permissions !== 0;
        } catch (error) {
            console.error("检查权限失败:", error);
            return false;
        }
    }
}

