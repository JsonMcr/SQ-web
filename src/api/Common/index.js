// 引入公共请求模块
import {instance as request} from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
const API_URL_PLANT = import.meta.env.VITE_API_PLANT_URL
// 页面接口
const api = {
    // 获取区域下拉列表
    getAddrList(param) {
        return request({
            url: API_URL + "/odata/BsAreaOData",
            method: "get",
            params: param 
        })
    },
    // 新增二级单位
    addSecondUnit(param) {
        return request({
            url: API_URL + "/api/SecondaryEnterprise",
            method: "post",
            withCredentials: true,
            data: param 
        })
    },
    // 获取二级单位下拉列表
    getUnitParent(param){
        return request({
            url: API_URL + "/odata/BizEnterpriseOData",
            method: "get",
            params: param 
        })
    },
    // 获取三级单位和二级单位（村）
    getUnitChild(param){
        return request({
            url: API_URL + '/odata/BizEnterpriseOData/GetBizEnterpriseDetail(EnterpriseId='+param+')',
            method: "get",
        })
    },
    // 三级单位不包含二级单位
    getUnitChildNo(param){
        const filter = `EnterpriseId ne '${param}'`;
        return request({
            url: API_URL + `/odata/BizEnterpriseOData/GetBizEnterpriseDetail(EnterpriseId=${param})?$filter=${encodeURIComponent(filter)}`,
            method: "get",
        })
    },
    //上报获取负责人下拉列表
    getUserList(){
        return request({
            url: API_URL + "/odata/UserData",
            method: "get",
        })
    },
    //牧草负责人下拉列表
    getUserPlant(){
        return request({
            url: API_URL_PLANT + "/odata/UserData",
            method: "get",
        })
    },
}
export default api