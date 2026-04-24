const counters = document.querySelectorAll('.counter');

let started = false;

const startCounter = () => {
  if (started) return;

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;

      const increment = target / 200;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCount();
  });

  started = true;
};


// 👇 Intersection Observer (the magic)
const section = document.querySelector('.stats-section');

const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    startCounter();
  }
}, {
  threshold: 0.5 // triggers when 50% is visible
});

observer.observe(section);

window.addEventListener("load", function () {
  hidePreloader();
});

// Fallback (very important)
setTimeout(() => {
  hidePreloader();
}, 3000);

function hidePreloader() {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.style.opacity = "0";
    preloader.style.transition = "0.5s";

    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  }
}