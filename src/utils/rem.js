// utils/rem.js
// 设置 rem 基准值
function setRem() {
  const designWidth = 1940 // 设计稿宽度

  // 当前窗口宽度
  const clientWidth = document.documentElement.clientWidth
  // 计算缩放比例
  const scale = clientWidth / designWidth

  // 设置根字体大小
  document.documentElement.style.fontSize = Math.round(scale * 100) + 'px';

  console.log(`当前rem基准值: ${document.documentElement.style.fontSize}`)
}

// 初始化
setRem()

// 监听窗口变化
// window.addEventListener('resize', setRem)
//
// // 监听页面显示（处理浏览器后退时的情况）
// window.addEventListener('pageshow', function(e) {
//   if (e.persisted) {
//     setRem()
//   }
// })

// 导出工具函数
export const px2rem = (px) => {
  return px / 194 + 'rem'
}

export const rem2px = (rem) => {
  return rem * 194 + 'px'
}
