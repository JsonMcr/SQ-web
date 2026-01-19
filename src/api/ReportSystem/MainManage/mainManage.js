// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api = {
    // 获取区域下拉列表
    getAddrList(param) {
        return Http.get(API_URL + '/odata/BsAreaOData?AreaId=' + param)
    },
    // 表格-列表查询
    tableList(param){
        return Http.get(API_URL+'/Enterprise/pageList?'+param)
    },
    // 编辑回显
    editInfo(param){
        return Http.get(API_URL+'/Enterprise/info?'+param)
    },
    // 表格-编辑提交
    editSubmit(param){
        return Http.put(API_URL+'/Enterprise', param)
    },
    // 表格-新建提交
    addSubmit(param){
        return Http.post(API_URL+'/Enterprise', param)
    },
    //获取负责人下拉列表
    getPerson(){
        return Http.get(API_URL+'/odata/UserData')
    },
}
export default api