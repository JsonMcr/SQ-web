export function formatNumber_int(value) {
  // 处理 undefined、null 等无效值
  if (!value || isNaN(value)) {
    return 0
  }

  // 转换为数字
  const num = Number(value)

  // 处理 NaN
  if (isNaN(num)) {
    return 0
  }

  // 值为 0 返回 false
  if (num === 0) {
    return 0
  }

  // 保留两位小数，并转换为数字类型
  // return Number(num.toFixed(2))
  return parseInt(String(num))
}

export function formatNumber_flot1(value) {
  // 处理 undefined、null 等无效值
  if (!value || isNaN(value)) {
    return 0
  }

  // 转换为数字
  const num = Number(value)

  // 处理 NaN
  if (isNaN(num)) {
    return 0
  }

  // 值为 0 返回 false
  if (num === 0) {
    return 0
  }

  // 保留两位小数，并转换为数字类型
  return Number(num.toFixed(1))
}
