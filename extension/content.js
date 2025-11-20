// LeetCode AI Assistant - Content Script
(function() {
  'use strict';

  // Create floating assistant button
  function createAssistantButton() {
    const button = document.createElement('div');
    button.id = 'leet-ai-assistant-btn';
    button.innerHTML = '🔥';
    button.title = 'LeetCode 🔥 Assistant';
    document.body.appendChild(button);

    button.addEventListener('click', () => {
      toggleAssistantPanel();
    });
  }

  // Create assistant panel
  function createAssistantPanel() {
    const panel = document.createElement('div');
    panel.id = 'leet-ai-panel';
    panel.innerHTML = `
      <div class="leet-ai-header">
        <h3>🔥 Assistant</h3>
        <button id="leet-ai-close">×</button>
      </div>
      <div class="leet-ai-content">
        <div class="leet-ai-tabs">
          <button class="leet-ai-tab active" data-tab="hint">Hint</button>
          <button class="leet-ai-tab" data-tab="explain">Explain</button>
          <button class="leet-ai-tab" data-tab="optimize">Optimize</button>
        </div>
        <div class="leet-ai-body">
          <div id="leet-ai-hint" class="leet-ai-tab-content active">
            <p>Click "Get Hint" to receive 🔥-powered hints for this problem.</p>
            <button class="leet-ai-action-btn" id="get-hint-btn">Get Hint</button>
          </div>
          <div id="leet-ai-explain" class="leet-ai-tab-content">
            <p>Click "Explain Solution" to get a detailed explanation.</p>
            <button class="leet-ai-action-btn" id="explain-btn">Explain Solution</button>
          </div>
          <div id="leet-ai-optimize" class="leet-ai-tab-content">
            <p>Click "Optimize Code" to improve your solution.</p>
            <button class="leet-ai-action-btn" id="optimize-btn">Optimize Code</button>
          </div>
        </div>
        <div class="leet-ai-response" id="leet-ai-response"></div>
      </div>
    `;
    document.body.appendChild(panel);

    // Tab switching
    document.querySelectorAll('.leet-ai-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        document.querySelectorAll('.leet-ai-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.leet-ai-tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`leet-ai-${tabName}`).classList.add('active');
      });
    });

    // Close button
    document.getElementById('leet-ai-close').addEventListener('click', () => {
      panel.style.display = 'none';
    });

    // Action buttons
    document.getElementById('get-hint-btn').addEventListener('click', () => getHint());
    document.getElementById('explain-btn').addEventListener('click', () => explainSolution());
    document.getElementById('optimize-btn').addEventListener('click', () => optimizeCode());
  }

  function toggleAssistantPanel() {
    const panel = document.getElementById('leet-ai-panel');
    if (panel) {
      panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }
  }

  // Extract problem information from LeetCode page
  function getProblemInfo() {
    // Try multiple selectors for title (LeetCode has changed their structure)
    let problemTitle = '';
    const titleSelectors = [
      '[data-cy="question-title"]',
      'a[href*="/problems/"]',
      'h3',
      '[class*="title"]',
      'div[class*="Title"]',
      'h1',
      'h2'
    ];
    
    for (const selector of titleSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        problemTitle = element.textContent?.trim() || '';
        if (problemTitle && problemTitle.length > 0 && problemTitle.length < 200) {
          break;
        }
      }
    }
    
    // Try multiple selectors for description
    let problemDescription = '';
    const descSelectors = [
      '[data-cy="question-detail-main-tabs"]',
      '[class*="question-content"]',
      '[class*="QuestionContent"]',
      '[class*="description"]',
      '[class*="Description"]',
      'div[class*="content"]',
      '[data-key="description"]'
    ];
    
    for (const selector of descSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        problemDescription = element.textContent?.trim() || element.innerText?.trim() || '';
        if (problemDescription && problemDescription.length > 50) {
          break;
        }
      }
    }
    
    // If still no description, try to get from page text
    if (!problemDescription || problemDescription.length < 50) {
      const bodyText = document.body.innerText || document.body.textContent || '';
      // Try to extract problem description from page
      const problemMatch = bodyText.match(/(?:Problem|Description|Question)[\s\S]{50,1000}/i);
      if (problemMatch) {
        problemDescription = problemMatch[0].substring(0, 2000);
      }
    }

    // Try multiple selectors for code editor
    const codeSelectors = [
      'textarea[data-cy="code-input"]',
      '.monaco-editor textarea',
      'textarea[class*="input"]',
      'textarea',
      'pre[class*="code"]',
      'code'
    ];
    
    let currentCode = '';
    for (const selector of codeSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        currentCode = element.value || element.textContent || '';
        if (currentCode && currentCode.trim().length > 0) {
          break;
        }
      }
    }

    // Fallback title from URL if still not found
    if (!problemTitle || problemTitle === 'Unknown Problem') {
      const urlMatch = window.location.pathname.match(/\/problems\/([^\/]+)/);
      if (urlMatch) {
        problemTitle = urlMatch[1].split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
      }
    }

    // Final fallback
    if (!problemTitle) {
      problemTitle = 'LeetCode Problem';
    }
    
    if (!problemDescription || problemDescription.length < 20) {
      problemDescription = 'Problem description not found. Please ensure you are on a LeetCode problem page.';
    }

    return {
      title: problemTitle.trim(),
      description: problemDescription.substring(0, 2000).trim(),
      code: currentCode.trim()
    };
  }

  // API call to backend
  async function callBackendAPI(endpoint, data) {
    try {
      const response = await fetch(`http://localhost:3000/api/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      return { error: 'Failed to connect to backend. Make sure the server is running.' };
    }
  }

  async function getHint() {
    const responseDiv = document.getElementById('leet-ai-response');
    responseDiv.innerHTML = '<p class="loading">🤔 Getting hint...</p>';
    
    const problemInfo = getProblemInfo();
    
    // Validate problem info
    if (!problemInfo.title || problemInfo.title === 'LeetCode Problem' || !problemInfo.description || problemInfo.description.length < 20) {
      responseDiv.innerHTML = `<p class="error">⚠️ Could not extract problem information. Please make sure you are on a LeetCode problem page and refresh the page.</p><p style="margin-top: 10px; font-size: 12px;">Title: ${problemInfo.title || 'Not found'}<br>Description length: ${problemInfo.description?.length || 0} chars</p>`;
      return;
    }
    
    const result = await callBackendAPI('hint', {
      title: problemInfo.title,
      description: problemInfo.description
    });

    if (result.error) {
      responseDiv.innerHTML = `<p class="error">${result.error}</p>`;
    } else {
      responseDiv.innerHTML = `<div class="response-content">${result.hint || result.response}</div>`;
    }
  }

  async function explainSolution() {
    const responseDiv = document.getElementById('leet-ai-response');
    responseDiv.innerHTML = '<p class="loading">📚 Generating explanation...</p>';
    
    const problemInfo = getProblemInfo();
    
    // Validate problem info
    if (!problemInfo.title || problemInfo.title === 'LeetCode Problem' || !problemInfo.description || problemInfo.description.length < 20) {
      responseDiv.innerHTML = `<p class="error">⚠️ Could not extract problem information. Please make sure you are on a LeetCode problem page and refresh the page.</p>`;
      return;
    }
    
    const result = await callBackendAPI('explain', {
      title: problemInfo.title,
      description: problemInfo.description,
      code: problemInfo.code
    });

    if (result.error) {
      responseDiv.innerHTML = `<p class="error">${result.error}</p>`;
    } else {
      responseDiv.innerHTML = `<div class="response-content">${result.explanation || result.response}</div>`;
    }
  }

  async function optimizeCode() {
    const responseDiv = document.getElementById('leet-ai-response');
    responseDiv.innerHTML = '<p class="loading">⚡ Optimizing code...</p>';
    
    const problemInfo = getProblemInfo();
    if (!problemInfo.code || problemInfo.code.trim().length === 0) {
      responseDiv.innerHTML = '<p class="error">Please write some code first!</p>';
      return;
    }

    const result = await callBackendAPI('optimize', {
      title: problemInfo.title,
      description: problemInfo.description,
      code: problemInfo.code
    });

    if (result.error) {
      responseDiv.innerHTML = `<p class="error">${result.error}</p>`;
    } else {
      responseDiv.innerHTML = `<div class="response-content">${result.optimized || result.response}</div>`;
    }
  }

  // Initialize when page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Wait a bit for LeetCode page to fully load
    setTimeout(() => {
      createAssistantButton();
      createAssistantPanel();
    }, 1000);
  }
})();

