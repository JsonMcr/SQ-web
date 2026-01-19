// 引入公共请求模块
import {instance as request} from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_PLANT_URL
// 页面接口
const api = {
    // 地块列表
    getTable(param) {
        return request({
            url: API_URL + "/odata/PlotOData",
            method: "get",
            params: param 
        })
    },
}
export default api