document.querySelectorAll('.ch-copy').forEach((button) => {
  const text = button.previousElementSibling;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
      button.textContent = 'Copied';
    } catch (err) {
      // Some in-app browsers block copying, so select the text instead
      window.getSelection().selectAllChildren(text);
      button.textContent = 'Selected. Now copy it';
    }
    setTimeout(() => { button.textContent = 'Copy prompt'; }, 2500);
  });
});
