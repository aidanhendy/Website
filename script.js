const faders = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
        }
    });
}, {threshold:0.2});

faders.forEach(f => observer.observe(f));

const topBtn = document.getElementById('topBtn');

window.onscroll = () => {
    topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
};

topBtn.onclick = () => {
    window.scrollTo({top:0, behavior:'smooth'});
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});
