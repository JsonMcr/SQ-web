import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// 按需引入element-plus
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// import fs from 'fs-extra';
import postcssPxToViewport from 'postcss-px-to-viewport'

// 导出配置函数，支持环境变量
export default ({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '');
  const getOutputDir = () => {
    switch (mode) {
      case 'prod':
      case 'production':
        return './deploy/prod/dist'
      case 'uat':
      default:
        return './deploy/uat/dist'
    }
  }
  return defineConfig({
    // 使用绝对路径，避免部署时的路径问题
    // 如果部署在子目录，可以通过环境变量 VITE_BASE_URL 配置
    base: env.VITE_BASE_URL || "/",
    plugins: [
      vue(),
      AutoImport({
        imports: ['vue'], // 自动导入Vue（Vue Router和Pinia的API自动导入把'vue-router', 'pinia'添加到数组即可
        // resolvers: [ElementPlusResolver()],
      }),
      Components({
        // resolvers: [ElementPlusResolver()],
      }),
    ],
    //配置引入路径
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    build: {
      outDir: getOutputDir(),
    },
    // 配置服务器
    server: {
      host: 'a.t.nxin.com', // 域名
      port: 8080, // 端口
      https: false, // 是否https
      open: false, // 编译后默认打开浏览器
      // return Http.get('/api-test/Farm/addPlotInfo?'+param)
      //本地配置代理，直接访问后端接口
      // proxy: {
      //   '/api-test': {
      //     target: 'https://10.100.25.25:5005/',//后端的接口地址
      //     changeOrigin: true,
      //     secure: false,
      //     rewrite: (path) => path.replace(/^\/api-test/, '')
      //   }
      // }
    },
    css: {
      postcss: {
        plugins: [
          postcssPxToViewport({
            unitToConvert: 'px', // 要转换的单位
            viewportWidth: 1920, // 设计稿宽度
            viewportHeight: 1080, // 设计稿高度
            unitPrecision: 5, // 转换后的精度
            propList: ['*'], // 要转换的属性列表
            viewportUnit: 'vw', // 转换后的单位
            fontViewportUnit: 'vw', // 字体转换后的单位
            selectorBlackList: [], // 不转换的选择器
            minPixelValue: 1, // 最小转换值
            mediaQuery: false, // 媒体查询中的px是否转换
            replace: true, // 是否直接替换值
            exclude: [/node_modules/, /src\/assets\/css/, /src\/views\/ReportSystem\/DataManage/, /src\/views\/PastureSystem\/OrganizeManage/, /src\/views\/ReportSystem\/FillTpl/], // 排除的文件
            include: [/src\/views\/LargeScreen/], // 包含的文件
            landscape: false, // 是否处理横屏情况
            landscapeUnit: 'vw', // 横屏单位
            landscapeWidth: 1080 // 横屏宽度
          })
        ]
      }
    }
  });
}
