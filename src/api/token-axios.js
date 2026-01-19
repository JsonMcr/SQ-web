import axios from "axios";
import AuthService from "@/api/auth-token.js";

/**
 * Axios 请求实例配置说明：
 * 
 * 1. 控制是否携带 token：
 *    - 默认：需要 token（会自动添加 Authorization header）
 *    - 不需要 token：在请求配置中添加 needToken: false
 *    示例：
 *      request({
 *        url: '/api/public',
 *        needToken: false  // 不携带 token
 *      })
 * 
 * 2. 控制是否携带 cookie：
 *    - 默认：不携带 cookie（withCredentials: false）
 *    - 需要携带 cookie：在请求配置中添加 withCredentials: true
 *    示例：
 *      request({
 *        url: '/api/with-cookie',
 *        withCredentials: true  // 携带 cookie
 *      })
 * 
 * 3. 组合使用：
 *      request({
 *        url: '/api/custom',
 *        needToken: false,        // 不携带 token
 *        withCredentials: true    // 携带 cookie
 *      })
 */

// 定义全局变量，用于锁机制和请求队列
let isRefreshing = false;
let pendingRequests = []; // 存储要重新请求的队列

/**
 * 获取当前菜单对应的 token（同步方法，优先使用）
 * @returns {string|null} token 字符串或 null
 */
function getCurrentMenuToken() {
  // 解析url上的授权参数
  const url = window.location.href;
  let authParams = AuthService.checkUrlHasAuthParams(url);
  // 判断授权参数：enterpriseId 和 childEnterpriseId 是非必填的，默认为 0
  // 只需要检查菜单ID是否存在，因为 e、ce、g 可能为 0，不能用 ! 判断
  if (!authParams || !authParams.m) {
      return null;
  }
  let uid = sessionStorage.getItem("uid");
  let token = null;
  // 确保所有参数都有默认值 0（e、ce、g 可能为 0，这是有效值）
  let enterpriseId = authParams.e ?? 0;
  let childEnterpriseId = authParams.ce ?? 0;
  let groupId = authParams.g ?? 0;
  if (authParams && uid) {
      // 从Storage中获取Token
      token = AuthService.getTokenByStorage(uid, enterpriseId, childEnterpriseId, authParams.m, groupId);
  }
  return token;
}

export const instance = axios.create({
  //baseURL: 1, // 优先使用环境变量中的API地址
  timeout: 15000,
});

// 默认不携带 cookie
instance.defaults.withCredentials = false;

// 请求拦截器，根据配置决定是否添加 token 和携带 cookie
instance.interceptors.request.use(
  async(config) => {
    try {
      // 处理 withCredentials（是否携带 cookie）
      // 如果配置中明确指定了 withCredentials，使用配置的值
      // 否则使用默认值 false
      if (config.withCredentials !== undefined) {
        // 配置中已指定，使用配置的值
      } else {
        // 如果没有指定，保持默认值 false
        config.withCredentials = false;
      }
      
      // 处理 token（是否携带 token）
      // 默认需要 token，如果配置中指定了 needToken: false，则不添加 token
      const needToken = config.needToken !== false; // 默认为 true
      
      if (needToken) {
        // 获取当前菜单对应的 token
        let token = getCurrentMenuToken();
        if (token) {
          // 检查并刷新token
          token = await AuthService.checkTokenAndRefresh(token);
          const token_type = sessionStorage.getItem("token_type") || "Bearer";
          config.headers["Authorization"] = `${token_type} ${token}`;
        } else {
          // 如果没有 token，终止请求
          return Promise.reject(new axios.Cancel('未找到 token，请求已终止'));
        }
      } else {
        // 如果不需要 token，确保不添加 Authorization header
        // 如果之前有设置，可以删除（但通常不需要，因为默认就没有）
        if (config.headers && config.headers["Authorization"]) {
          delete config.headers["Authorization"];
        }
      }
      
      return config;
    } catch (error) {
      // 如果是取消请求的错误，直接抛出
      if (axios.isCancel(error)) {
        return Promise.reject(error);
      }
      console.error("请求拦截器处理 token 时出错:", error);
      return Promise.reject(error);
    }
  },
  (error) => {
    console.error("请求拦截器错误:", error);
    return Promise.reject(error);
  }
);

// 响应拦截器：处理各种状态码和业务逻辑
instance.interceptors.response.use(
  (response) => {
    // 处理成功的响应（HTTP状态码200）
    const data = response.data;
    
    // 检查业务状态码
    if (data && typeof data === 'object' && 'code' in data) {
      const code = data.code;
      
      // 正常状态：code === 0 或 code === 200
      if (code === 0 || code === 200) {
        return response;
      }
      // 其他业务错误码
      const error = new Error(data.msg || `业务错误，状态码: ${code}`);
      error.code = code;
      error.response = response;
      return Promise.reject(error);
    }
    
    // 如果没有 code 字段，直接返回响应
    return response;
  },
  async (error) => {
    // 处理 HTTP 错误状态码
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      
      // 401 未授权：token 过期或无效
      if (status === 401) {
        const errorMsg = new Error(data?.msg || "过期或无效的token");
        errorMsg.code = status;
        errorMsg.response = error.response;
        console.error("401 过期或无效的token:", errorMsg);
        return Promise.reject(errorMsg);
      }
      
      // 403 禁止访问
      if (status === 403) {
        const errorMsg = new Error(data?.msg || "禁止访问");
        errorMsg.code = status;
        errorMsg.response = error.response;
        console.error("403 禁止访问:", errorMsg);
        return Promise.reject(errorMsg);
      }
      
      // 404 未找到
      if (status === 404) {
        const errorMsg = new Error(data?.msg || "请求的资源未找到");
        errorMsg.code = status;
        errorMsg.response = error.response;
        console.error("404 未找到:", errorMsg);
        return Promise.reject(errorMsg);
      }
      
      // 500 服务器错误
      if (status === 500) {
        const errorMsg = new Error(data?.msg || "服务器内部错误");
        errorMsg.code = status;
        errorMsg.response = error.response;
        console.error("500 服务器错误:", errorMsg);
        return Promise.reject(errorMsg);
      }
      
      // 其他 HTTP 错误状态码
      const errorMsg = new Error(data?.msg || `请求失败，状态码: ${status}`);
      errorMsg.code = status;
      errorMsg.response = error.response;
      return Promise.reject(errorMsg);
    }
    
    // 处理网络错误（无响应）
    if (error.request) {
      const errorMsg = new Error("网络错误，请检查网络连接");
      errorMsg.request = error.request;
      console.error("网络错误:", errorMsg);
      return Promise.reject(errorMsg);
    }
    
    // 其他错误
    return Promise.reject(error);
  }
);

// HTTP工具类
export default class Http {
  /**
   * 判断请求是否成功
   */
  static isSuccess(res) {
    if (res.status >= 200 && res.status < 300) {
      return res.data;
    } else {
      this.requestException(res);
    }
  }

  /**
   * 异常处理
   */
  static requestException(res) {
    const error = new Error(res.statusText || "请求失败");
    error.response = res;
    throw error;
  }

  /**
   * GET 请求
   */
  static get(url, params) {
    return instance
      .get(this.formatQuery(url, params))
      .then(this.isSuccess)
      .catch((error) => Promise.reject(error));
  }

  /**
   * DELETE 请求
   */
  static delete(url, data) {
    return instance
      .delete(url, { data })
      .then(this.isSuccess)
      .catch((error) => Promise.reject(error));
  }

  /**
   * POST 请求
   */
  static post(url, data, type = "json") {
    const { headers, formattedData, responseType } = this.prepareData(
      type,
      data
    );
    return instance
      .post(url, formattedData, {
        headers,
        responseType: responseType,
      })
      .then(this.isSuccess)
      .catch((error) => Promise.reject(error));
  }

  /**
   * PUT 请求
   */
  static put(url, data, type = "json") {
    const { headers, formattedData } = this.prepareData(type, data);
    return instance
      .put(url, formattedData, { headers })
      .then(this.isSuccess)
      .catch((error) => Promise.reject(error));
  }

  /**
   * PATCH 请求
   */
  static patch(url, data, type = "json") {
    const { headers, formattedData } = this.prepareData(type, data);
    return instance
      .patch(url, formattedData, { headers })
      .then(this.isSuccess)
      .catch((error) => Promise.reject(error));
  }

  /**
   * 通用数据处理逻辑，根据类型处理数据格式
   */
  static prepareData(type, data) {
    let headers = {};
    let formattedData = data;
    let responseType = "json"; // 默认响应类型为json

    switch (type) {
      case "form":
        formattedData = this.formatQueryPost(data);
        headers["Content-Type"] = "application/x-www-form-urlencoded";
        break;
      case "json":
      default:
        formattedData = JSON.stringify(data);
        headers["Content-Type"] = "application/json";
        break;
      case "arraybuffer":
        formattedData = data;
        headers["Content-Type"] = "application/json";
        responseType = "arraybuffer";
        break;
    }

    return { headers, formattedData, responseType };
  }

  /**
   * 格式化 URL 参数（GET 请求）
   */
  static formatQuery(url, query) {
    const params = Object.entries(query || {})
      .filter(([_, value]) => value !== undefined)
      .map(
        ([key, value]) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
      )
      .join("&");

    return params ? `${url}${url.includes("?") ? "&" : "?"}${params}` : url;
  }

  /**
   * 格式化 POST 表单数据
   */
  static formatQueryPost(query) {
    return Object.entries(query || {})
      .filter(([_, value]) => value !== undefined)
      .map(
        ([key, value]) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
      )
      .join("&");
  }
}
