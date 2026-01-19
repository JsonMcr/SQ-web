// 引入公共请求模块
import Http from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_BASE_URL
const API_URL_BASICMANAGE = import.meta.env.VITE_API_BASICMANAGE_URL
// 页面接口
const api = {
    // 表格-列表查询
    tableList(param){
        return Http.get(API_URL+'/Farm/pageList?'+param)
    },
    // 表格-编辑提交
    editSubmit(param){
        return Http.put(API_URL+'/Farm', param)
    },
    // 编辑回显
    editInfo(param){
        return Http.get(API_URL+'/Farm/info?'+param)
    },
    // 表格-新建提交
    addSubmit(param){
        return Http.post(API_URL+'/Farm', param)
    },
    //获取负责人下拉列表
    getPerson(){
        return Http.get(API_URL+'/odata/UserData')
    },
    // 绑定地块回显
    getBlocks(param){
        return Http.get(API_URL_BASICMANAGE+'/odata/PlotOData?'+param)
    },
    // 绑定地块提交
    bindSubmit(param){
        return Http.post(API_URL+'/Farm/addPlot', param)
    },
    // 地块回显
    bindShow(param){
        return Http.get(API_URL+'/Farm/addPlotInfo?'+param)
    },
    // 状态切换
    setStatus(param){
        return Http.post(API_URL+'/Farm/setStatus', param)
    },
}
export default api