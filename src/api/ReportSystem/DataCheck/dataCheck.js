// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_REPORT_URL
const API_URL_BASIC = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 列表查询
    tableList(param) {
        return Http.get(API_URL + '/FormIssue/pageList?' + param)
    },
    // 发布
    publicApi(param) {
        return Http.post(API_URL + '/FormIssue/issue', param)
    },
    //获取上报用户
    getUserSlc() {
        return Http.get(API_URL_BASIC + '/odata/UserData')
    },
    // 归属主体
    mainList() {
        return Http.get(API_URL_BASIC + '/odata/EnterpriseOData')
    },
    // 回显信息
    infoMsg(param) {
        return Http.get(API_URL + '/FormIssue/info?' + param)
    },
    // 编辑提交
    editSubmit(param) {
        return Http.put(API_URL + '/FormIssue', param)
    }
}
export default api