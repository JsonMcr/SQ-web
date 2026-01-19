// 引入公共请求模块
import {instance as request} from '@/api/token-axios.js'
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 表格-获取数据
    tableList(param) {
        return Http.get(API_URL + '/odata/UserData?' + param)
    },
    // 表格-编辑提交
    editSubmit(param) {
        return request({
            url: API_URL + "/api/User/update-info",
            method: "post",
            withCredentials: true,
            data: param 
        })
    },
    // 表格-新建提交
    addSubmit(param) {
        return request({
            url: API_URL + "/api/User/",
            method: "post",
            withCredentials: true,
            data: param 
        })
    },
    // 获取区域下拉列表
    getAddrList(param) {
        return Http.get(API_URL + '/odata/BsAreaOData?AreaId=' + param)
    },
    // 获取乡镇下拉列表
    getList_xz(){
        return Http.get(API_URL+'/BizEnterprise/townThirdEnterpriseList')
    },
    // 获取企业下拉列表
    getList_qy(){
        return Http.get(API_URL+'/BizEnterprise/thirdEnterpriseList')
    },
}
export default api