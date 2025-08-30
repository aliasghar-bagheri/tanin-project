export function debounce<T>(fn: (...args: T[]) => void, delay: number = 500) {
  let timeout: NodeJS.Timeout;
  return (...args: T[]) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
