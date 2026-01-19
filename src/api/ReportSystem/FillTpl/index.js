// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_REPORT_URL
const API_URL_BASIC = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 列表查询
    tableList(param) {
        return Http.get(API_URL + '/Template/pageList?' + param)
    },
    // 列表查询
    childList(param) {
        return Http.get(API_URL + '/Template/childPageList?' + param)
    },
    // 启用停用按钮
    setStatus(param) {
        return Http.post(API_URL + '/Template/setStatus' , param)
    },
    // 表格详情查询
    // descTableInfo(param) {
    //     return Http.get(API_URL + '/Template/info?' + param)
    // },
    // 乡镇列表+三级列表
    xzList(param) {
        return Http.get(API_URL_BASIC + '/BizEnterprise/TownThirdEnterpriseList?' + param)
    },
    /** 获取所有三级单位列表 */
    allThirdEnterpriseList() {
        return Http.get(API_URL_BASIC + '/odata/EnterpriseOData?$select=EnterpriseId,EnterpriseName,Pid,EnterpriseType')
    },
    // 三级企业
    qyList() {
        return Http.get(API_URL_BASIC + '/BizEnterprise/ThirdEnterpriseList')
    },
    // 二级乡镇列表
    descInfo() {
        return Http.get(API_URL_BASIC + '/BizEnterprise/townList')
    },
    // 新建提交
    addSubmit(param) {
        return Http.post(API_URL + '/Template' , param)
    },
    // 编辑提交
    editSubmit(param) {
        return Http.put(API_URL + '/Template' , param)
    },
    // 编辑回显
    editShow(param) {
        return Http.get(API_URL + '/Template/info?' + param)
    },
}
export default api
