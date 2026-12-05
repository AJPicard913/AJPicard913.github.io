if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('is-pending');
      observer.unobserve(target);
    }
  }, { threshold: 0.13 });
  for (const panel of document.querySelectorAll('[data-reveal]')) {
    if (panel.getBoundingClientRect().top > window.innerHeight) panel.classList.add('is-pending');
    observer.observe(panel);
  }
}
