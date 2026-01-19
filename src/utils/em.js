// utils/rem.js
// 设置 rem 基准值
export default function setEm(documentElement) {
  const designWidth = 1940 // 设计稿宽度

  // 当前窗口宽度
  const clientWidth = document.documentElement.clientWidth
  // 计算缩放比例
  const scale = clientWidth / designWidth

  // 设置根字体大小
  documentElement.style.fontSize = Math.round(scale * 100) + 'px';

  console.log(`当前rem基准值: ${documentElement.style.fontSize}`)
}

export function getEm() {
  const designWidth = 1940 // 设计稿宽度

  // 当前窗口宽度
  const clientWidth = document.documentElement.clientWidth
  // 计算缩放比例
  const scale = clientWidth / designWidth;

  return Math.round(scale * 100) + 'px';
}

export function getFontSize(size) {
  const designWidth = 1940 // 设计稿宽度

  // 当前窗口宽度
  const clientWidth = document.documentElement.clientWidth
  // 计算缩放比例
  const scale = clientWidth / designWidth;

  return Math.round(size * scale);
}

//  地图适配大屏缩放缩放
export function getMapZoom() {
  // 当前窗口宽度
  const clientWidth = document.documentElement.clientWidth

  if (clientWidth < 1920 && clientWidth > 2000) {
    return 8;
  }

  if (clientWidth > 1920 && clientWidth < 4200) {
    return 10
  }
  return 8;
}
