export const observer = new MutationObserver((mutationsList) => {
  for (const mutation of mutationsList) {
    console.log('DOM changed:', mutation);
  }
});

