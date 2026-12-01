// Function to copy code to clipboard
function copyCode(button) {
  // Get the code text from the data attribute
  let code = button.getAttribute('data-code');

  // If data-code attribute is not present, extract from DOM
  if (!code) {
    // The button is inside a container, and the pre element is the second child
    const container = button.parentElement;

    // Find the pre element which should be the next sibling or among the children
    // In our case, the pre element is the second child of the container (after the button)
    const preElement = container.children[1];

    if (!preElement || preElement.tagName !== 'PRE') {
      console.error('Could not find pre element for copy button');
      return;
    }

    const codeElement = preElement.querySelector('code');

    if (!codeElement) {
      console.error('Could not find code element within pre element');
      return;
    }

    // Extract the text content from the code element
    code = codeElement.innerText;
  }

  // Use the Clipboard API to copy the text
  navigator.clipboard.writeText(code).then(() => {
    // Show success indicator
    showCopySuccess(button);
  }).catch(err => {
    console.error('Failed to copy code: ', err);
    // Fallback to older method if Clipboard API fails
    fallbackCopyTextToClipboard(code, button);
  });
}

// Fallback function for older browsers
function fallbackCopyTextToClipboard(text, button) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  
  // Avoid scrolling to bottom
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showCopySuccess(button);
    } else {
      console.error('Fallback: Copy command was unsuccessful');
    }
  } catch (err) {
    console.error('Fallback: Could not copy text: ', err);
  }
  
  document.body.removeChild(textArea);
}

// Show success indicator
function showCopySuccess(button) {
  // Hide the copy button
  button.style.display = 'none';
  
  // Create and show success element
  const successEl = document.createElement('div');
  successEl.className = 'copy-success';
  successEl.textContent = 'Скопировано!';
  successEl.style.display = 'block';
  
  // Position the success element where the button was
  const rect = button.getBoundingClientRect();
  successEl.style.top = button.offsetTop + 'px';
  successEl.style.right = button.offsetLeft + 'px';
  
  // Add to DOM
  const container = button.parentElement;
  container.appendChild(successEl);
  
  // Add show class for animation
  setTimeout(() => {
    successEl.classList.add('show');
  }, 10);
  
  // Remove success indicator after delay and restore button
  setTimeout(() => {
    successEl.remove();
    button.style.display = 'block';
  }, 2000);
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Add click event listeners to all copy buttons
  const copyButtons = document.querySelectorAll('.copy-button');
  copyButtons.forEach(button => {
    button.addEventListener('click', function() {
      copyCode(this);
    });
  });
});

// Also add event delegation in case buttons are added dynamically
document.addEventListener('click', function(e) {
  if (e.target.closest('.copy-button')) {
    e.preventDefault();
    copyCode(e.target.closest('.copy-button'));
  }
});