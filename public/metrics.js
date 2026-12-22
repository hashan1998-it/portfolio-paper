(() => {
  const count = (name) => {
    try {
      performance.mark('portfolio:' + name);
    } catch {
      return;
    }
  };
  document.addEventListener('click', (event) => {
    const a = event.target instanceof Element && event.target.closest('a');
    if (!a) return;
    if (a.pathname.startsWith('/resumes/') || a.pathname === '/resume')
      count('resume');
    else if (a.pathname.startsWith('/projects/')) count('case-study');
    else if (a.closest('.project-links') || a.hash === '#projects')
      count('project');
  });
  window.addEventListener('error', () => count('error'));
  window.addEventListener('unhandledrejection', () => count('error'));
  window.addEventListener('inquiry-accepted', () => count('contact'));
})();
