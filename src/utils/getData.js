export function getFirstImage(data, index = 0) {
  if (!data) return null;

  // 如果是字符串且非空
  if (typeof data === 'string') {
    return data;
  }

  // 如果是数组且有内容
  if (Array.isArray(data)) {
    return data[index];
  }

  return null;
}
