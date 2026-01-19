/**
 * 按 updatedTime 由大到小排序并取前5条数据
 * @param {Array} data - 原始数据数组
 * @returns {Array} 排序后的前5条数据
 */
export function sortAndLimitData(data) {
  if (!Array.isArray(data)) {
    console.error('数据必须是数组');
    return [];
  }

  // 按 updatedTime 由大到小排序（最新的在前面）
  const sortedData = data.sort((a, b) => {
    const timeA = new Date(a.updatedTime).getTime();
    const timeB = new Date(b.updatedTime).getTime();
    return timeB - timeA; // 降序排列
  });

  // 取前5条
  return sortedData.slice(0, 5);
}
