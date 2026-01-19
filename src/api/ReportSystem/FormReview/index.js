// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_REPORT_URL
const API_URL_BASIC = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 列表查询
    tableList(param) {
        return Http.get(API_URL + '/Form/pageList?' + param)
    },
    // 归属主体
    mainList() {
        return Http.get(API_URL_BASIC + '/odata/EnterpriseOData')
    },
    //获取上报用户
    getUserSlc() {
        return Http.get(API_URL_BASIC + '/odata/UserData')
    },
    // 审批
    approve(param) {
        return Http.post(API_URL + '/Form/approvedRejected' , param)
    },
    // 查看审批流程
    processView(param) {
        return Http.get(API_URL + '/Form/process?' + param)
    },
    // 详情查询
    detailInfo(param) {
        return Http.get(API_URL + '/Form/info?' + param)
    },
    //填报标题查询
    getTitleList() {
        return Http.get(API_URL + '/odata/TemplateOData')
    }
}
export default api