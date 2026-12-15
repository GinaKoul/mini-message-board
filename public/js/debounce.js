let timeoutId;

// Call callback after delay ignore other incoming calls
export default function debounce(e, callback, delay = 500) {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(async () => {
    await callback(e);
  }, delay);
}
