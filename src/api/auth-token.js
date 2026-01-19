
import axios from 'axios';
import { jwtDecode } from "jwt-decode";

const API_OPEN = import.meta.env.VITE_API_OPEN;
const LOGIN_URL = import.meta.env.VITE_LOGIN_URL;
const SYSTEM_ID = import.meta.env.VITE_SYSTEM_ID;
// const API_APIQLW = import.meta.env.VITE_API_APIQLW;

export default class AuthService {
    static #toLogin() {
        var currentUrl = window.location.href;
        const encodedUrl = encodeURI(currentUrl);
        window.location.replace(`${LOGIN_URL}?systemId=${SYSTEM_ID}&retUrl=${encodedUrl}`);
    }

    static async checkLogin() {
        // return new Promise(async (resolve, reject) => {
        //     var result = (await axios.get(`${API_OPEN}/api/nxin.usercenter.enterprise.list/7.0?source=0`, { withCredentials: true })).data;
        //     if (!result || result.code == 10011) { this.#toLogin(); return; }
        //     if (result.code == 0) { resolve(result.data); return; }
        //     // 跳转登录页
        //     this.#toLogin();
        //     throw '校验登录：未考虑到的场景';
        // });
        await this.getUser();
        return true;
    }

    /**
     * 解析Token
     * @param {string} token 
     * @returns 
     */
    static #decodeToken(token) {
        var tokenObj = jwtDecode(token);
        var m = tokenObj.menu_id;                // 菜单ID
        var e = tokenObj.enterprise_id;          // 单位ID
        var g = tokenObj.group_id;               // 集团ID
        var ce = tokenObj.child_enterprise_id;   // 三级单位ID
        var u = tokenObj.user_id;   // 用户ID
        return { m, e, g, ce, u };
    }

    /**
     * 获取当前登录用户信息
     * @returns 
     */
    static async getUser() {
        return new Promise(async (resolve, reject) => {
            var result = (await axios.get(`${API_OPEN}/api/nxin.usercenter.user.get/1.0`, { withCredentials: true })).data;
            if (!result || result.code == 10011) { this.#toLogin(); return; }
            var data = result.data;
            var dto = { id: data.idStr, loginName: data.loginName };
            sessionStorage.setItem('uid', dto.id);
            resolve(dto);
        });
    }

    /**
     * 获取Token
     * @param {string} e 二级单位ID
     * @param {string} ce 三级单位ID
     * @param {string} m 菜单ID
     * @param {string} g 集团ID
     * @returns Token字符串
     */
    static async getToken(e, ce, m, g = 0) {
        return new Promise(async (resolve, reject) => {
            var result = (await axios.get(`${API_OPEN}/api/nxin.architecture.authorization/1.0?e=${e || 0}&m=${m || 0}&ce=${ce || 0}&g=${g || 0}&open_req_src=shiqu`, { withCredentials: true })).data;
            if (!result || result.code == 10011) { this.#toLogin(); return; }
            var token = result.data.token;
            await this.storeToken(token);
            resolve(token);
        });
    }

    /**
     * 校验Token是否过期，过期后自动刷新
     * @param {string} token Token字符串
     * @returns 未过期时返回原Token，过期时自动刷新并返回新Token
     */
    static async checkTokenAndRefresh(token) {
        try {
            var tokenObj = jwtDecode(token);
            var endTime = tokenObj.exp;     // token过期时间
            var nowTime = Math.round(new Date() / 1000)
            var isExp = nowTime + 30 < endTime;  // 判断是否过期，允许30秒误差

            // 校验是否过期，未过期返回原值
            if (isExp) return token;

            var m = tokenObj.menu_id;                // 菜单ID
            var e = tokenObj.enterprise_id;          // 单位ID
            var g = tokenObj.group_id;               // 集团ID
            var ce = tokenObj.child_enterprise_id;   // 三级单位ID
            // 刷新 Token
            var tokenNew = await this.getToken(e, ce, m, g);
            return tokenNew;
        } catch (error) {
            throw error;
        }
    }

    /**
     * 从URL上解析生成Token
     * @returns Token 字符串
     */
    static async getTokenByUrl(url = null) {
        const param = this.#getUrlAuthParams(url);
        // 如果没有菜单ID，不能进行Token获取
        if (!param.m) {
            return;
        }
        // 确保所有参数都有默认值 0
        let enterpriseId = param.e || 0;
        let childEnterpriseId = param.ce || 0;
        let groupId = param.g || 0;
        return await this.getToken(enterpriseId, childEnterpriseId, param.m, groupId);
    }

    /**
     * 获取url或当前页面上的参数
     * @param {string} url 
     * @returns 
     */
    static #getUrlSearchParams(url = null) {
        try {
            if (!url) return new URLSearchParams(window.location.search);
            if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(url)) return new URL(url).searchParams; // 完整 URL
            const q = url.includes('?') ? url.slice(url.indexOf('?')) : url.startsWith('?') ? url : '';
            return new URLSearchParams(q);
        } catch {
            return new URLSearchParams();
        }
    }

    static #getUrlAuthParams(url = null) {
        const urlParams = this.#getUrlSearchParams(url);
        
        // 从环境变量获取默认值（用于本地开发）
        const defaultAppId = import.meta.env.VITE_DEFAULT_APPID || '';
        const defaultEnterpriseId = import.meta.env.VITE_DEFAULT_ENTERPRISE_ID || '0';
        const defaultChildEnterpriseId = import.meta.env.VITE_DEFAULT_CHILD_ENTERPRISE_ID || '0';
        const defaultGroupId = import.meta.env.VITE_DEFAULT_GROUP_ID || '0';
        
        // 优先使用URL中的参数，如果URL中没有，则使用环境变量中的默认值
        var m = urlParams.get('appid') || defaultAppId;
        var g = urlParams.get('groupId') || defaultGroupId || 0;
        // enterpriseId 和 childEnterpriseId 是非必填的，默认为 0
        var e = urlParams.get('enterpriseId') || defaultEnterpriseId || 0;
        var ce = urlParams.get('childEnterpriseId') || defaultChildEnterpriseId || 0;
        
        return { m, g, e, ce };
    }

    /**
     * 校验：当前链接上是否存在必需的授权参数
     * enterpriseId 和 childEnterpriseId 是非必填的，默认为 0
     * 只需要检查菜单ID是否存在
     * @returns 有值返回授权参数，否则返回null
     */
    static checkUrlHasAuthParams(url = null) {
        const param = this.#getUrlAuthParams(url);
        // 只要有菜单ID即可，enterpriseId 和 childEnterpriseId 可以默认为 0
        return param.m ? param : null;
    }

    /**
     * 存储Token
     * TODO：应该要按照菜单存储
     * @param {string} token 
     */
    static async storeToken(token) {
        var tokenObj = this.#decodeToken(token);
        // 确保所有ID都有默认值 0
        var e = tokenObj.e || 0;
        var ce = tokenObj.ce || 0;
        var g = tokenObj.g || 0;
        var sessionKey = `U${tokenObj.u}E${e}C${ce}M${tokenObj.m}G${g}`;
        sessionStorage.setItem(sessionKey, token);
        sessionStorage.setItem("LTOKEN", token);
    }

    /**
     * 从会话中获取Token
     * @param {string} u 
     * @param {string} e 
     * @param {string} ce 
     * @param {string} m 
     * @param {string} g 集团ID，默认为0
     * @returns 
     */
    static getTokenByStorage(u, e, ce, m, g = 0) {
        // 确保所有参数都有默认值 0
        var enterpriseId = e || 0;
        var childEnterpriseId = ce || 0;
        var groupId = g || 0;
        var sessionKey = `U${u}E${enterpriseId}C${childEnterpriseId}M${m}G${groupId}`;
        return sessionStorage.getItem(sessionKey) || '';
    }

    /**
     *  从Storage中取最后一次获取到的Token
     * @returns 
     */
    static getTokenByStorageLatest() {
        return sessionStorage.getItem("LTOKEN") || '';
    }

    /**
     * 自动获取Token
     * @param {string} url 链接地址，不传入的时自动获取当前页面链接
     * @returns Token字符串 or null
     */
    static async getTokenAuto(url = null) {
        // 解析url上的授权参数
        let authParams = this.checkUrlHasAuthParams(url);
        // 判断授权参数：enterpriseId 和 childEnterpriseId 是非必填的，只需要检查菜单ID
        // 只要有菜单ID和（企业ID或集团ID）之一即可
        if (!authParams || !authParams.m) {
            return null;
        }
        // 获取当前登录用户ID
        let uid = sessionStorage.getItem('uid');
        let token = null;
        // 确保所有参数都有默认值 0（e、ce、g 可能为 0，这是有效值，使用 ?? 而不是 ||）
        let enterpriseId = authParams.e ?? 0;
        let childEnterpriseId = authParams.ce ?? 0;
        let groupId = authParams.g ?? 0;
        // 如果存在授权参数和用户ID，则从Storage中获取Token
        if (authParams && uid) {
            // 从Storage中获取Token
            token = this.getTokenByStorage(uid, enterpriseId, childEnterpriseId, authParams.m, groupId);
        } else {
            // 从Storage中获取最后一次获取到的Token
            token = this.getTokenByStorageLatest();
        }
        if (!token) {
            // 重新获取Token
            token = await this.getToken(enterpriseId, childEnterpriseId, authParams.m, groupId);
        }
        if (token) return await this.checkTokenAndRefresh(token);
        return null;
    }
}