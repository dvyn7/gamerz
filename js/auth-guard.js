const allowedPaths = ['/login.html', '/signup.html', '/reset-password.html'];

(async () => {
  try {
    const session = await window.auth.getSession();
    const currentPath = window.location.pathname.substring(1) || 'index.html';

    if (!session && !allowedPaths.includes('/' + currentPath) && !currentPath.startsWith('product/') && !currentPath.startsWith('category/') && currentPath !== 'index.html') {
      window.location.href = '/login.html?redirect=' + encodeURIComponent(window.location.pathname);
    }
  } catch (e) {
    console.warn('Auth guard check failed:', e);
  }
})();
