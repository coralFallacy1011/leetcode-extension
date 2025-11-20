// Background service worker for LeetCode AI Assistant
chrome.runtime.onInstalled.addListener(() => {
  console.log('LeetCode AI Assistant installed');
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getProblemInfo') {
    // Handle any background tasks if needed
    sendResponse({ success: true });
  }
  return true;
});

