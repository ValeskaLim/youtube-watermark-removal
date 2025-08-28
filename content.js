// Function to remove the branding watermark
function removeBranding() {
  const branding = document.querySelectorAll('[class*="iv-branding"]');
  branding.forEach(el => el.remove());
}

// Run on page load
removeBranding();

// Watch for new elements
const observer = new MutationObserver(() => removeBranding());
observer.observe(document.body, { childList: true, subtree: true });
