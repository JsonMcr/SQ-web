// 引入公共请求模块
import {instance as request} from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 获取列表
    tableList(param) {
        return request({
            url: API_URL + "/api/SecondaryEnterprise",
            method: "get",
            params: param 
        })
    },
    // 获取区域下拉列表
    getAddrList(param) {
        return request({
            url: API_URL + "/odata/BsAreaOData",
            method: "get",
            params: param 
        })
    },
    // 编辑提交
    editSubmit(param) {
        return request({
            url: API_URL + "/api/secondaryEnterprise",
            method: "put",
            withCredentials: true,
            data: param 
        })
    },
    // 新建提交
    addSecondUnit(param) {
        return request({
            url: API_URL + "/api/SecondaryEnterprise",
            method: "post",
            withCredentials: true,
            data: param 
        })
    }
}
export default api