const ink = document.querySelector('.ink-field');

if (ink) {
  for (let i = 0; i < 18; i += 1) {
    const dot = document.createElement('span');
    dot.style.setProperty('--i', i);
    ink.appendChild(dot);
  }
}

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}
