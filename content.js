const SEARCH_INPUT_SELECTOR = 'input[name="search_query"]';
const MAX_ATTEMPTS = 20;
const RETRY_DELAY_MS = 250;

function focusSearchInput(attempt = 0) {
  const input = document.querySelector(SEARCH_INPUT_SELECTOR);

  if (input instanceof HTMLInputElement) {
    input.focus();
    return;
  }

  if (attempt >= MAX_ATTEMPTS) {
    return;
  }

  window.setTimeout(() => {
    focusSearchInput(attempt + 1);
  }, RETRY_DELAY_MS);
}

if (window.top === window && location.hostname === 'www.youtube.com' && location.pathname === '/') {
  focusSearchInput();
}
