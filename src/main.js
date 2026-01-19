import { createApp } from 'vue'
import App from './App.vue'
// 引入路由
import router from './router'
//引入系统公共样式文件
import 'normalize.css'
import '@/assets/css/base.less'
// 引入文字样式
import '@/assets/fonts/fonts.css'
// 滚动条样式美化
import "@/assets/css/scrollbarStyle.css";
//引入element-plus字体图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 全局element-plus引入
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//引入element-plus中文语言包
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
//引入消息提示框样式(解决提示框样式异常问题)
import "element-plus/theme-chalk/el-message.css"
import "element-plus/theme-chalk/el-message-box.css"
// 引入ElLoading服务
import { ElLoading } from 'element-plus'
// 引入rem适配
// import "./utils/rem.js"
// 引入pinia
import { createPinia } from 'pinia'
// 引入 HomeHelper 并注入到全局
import { HomeHelper } from '@/utils/homeHelper.js'

const pinia = createPinia()

const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(pinia)
app.use(router);
app.use(ElementPlus, {
  locale: zhCn,
})

// 将 HomeHelper 注入到 Vue 全局属性，可以在组件中通过 this.$HomeHelper 访问
app.config.globalProperties.$HomeHelper = HomeHelper;

// 创建带有默认配置的 loading 函数
const globalLoading = (options = {}) => {
  const defaultOptions = {
    lock: true,
    text: '加载中...',
    background: 'rgba(189, 189, 189, 0.5)'
  };
  // 合并用户提供的选项和默认选项
  const mergedOptions = { ...defaultOptions, ...options };
  return ElLoading.service(mergedOptions);
};
// 将带有默认配置的 loading 函数注册到全局
app.config.globalProperties.$loading = globalLoading;

// 设置页面标题
document.title = import.meta.env.VITE_APP_TITLE;
app.mount("#app");
