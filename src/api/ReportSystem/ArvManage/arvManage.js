// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_REPORT_URL
const API_URL_BASIC = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 审批流查询
    tableList(param){
        return Http.get(API_URL+'/ApprovalFlow/Query?townid='+param)
    },
    //审批流删除
    delList(param){
        return Http.delete(API_URL+'/ApprovalFlow/delete?townId='+param)
    },
    //乡镇审批
    getPersonXZ(param){
        return Http.get(API_URL_BASIC+`/odata/BizEnterpriseOData/GetUsersByEnterpriseId(enterpriseId='${param}')`)
    },
    //县级审批
    getPersonXJ(){
        return Http.get(API_URL_BASIC+"/odata/BizEnterpriseOData/GetUsersByEnterpriseId(enterpriseId='')")
    },
    // 新建提交
    addSubmit(param){
        return Http.post(API_URL+'/ApprovalFlow',param)
    },
    // 编辑提交
    editSubmit(param){
        return Http.put(API_URL+'/ApprovalFlow',param)
    },
    // 编辑回显
    editInfo(param){
        return Http.get(API_URL+'/ApprovalFlow/Query?'+param)
    },
}
export default api