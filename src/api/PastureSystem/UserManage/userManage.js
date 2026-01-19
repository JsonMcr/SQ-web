// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
// 页面接口
const api={
    // 表格-获取数据
    tableList(param){
        return Http.get(API_URL+'/odata/UserData?'+param)
    },
    // 表格-编辑提交
    editSubmit(param){
        return Http.post(API_URL+'/api/User/update-info', param)
    },
    // 表格-新建提交
    addSubmit(param){
        return Http.post(API_URL+'/api/User/', param)
    },
    // 行政区划下拉列表
    selectList(){
        return Http.get(API_URL+'/BizEnterprise/plantingThirdEnterpriseList')
    },
}
export default api