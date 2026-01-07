function toggleMenu() {
    let nav = document.getElementById("navMenu");
    
    nav.classList.toggle("show"); 
    // btn.classList.toggle("active");


}


const floatingBtn = document.getElementById('floatingBtn');
const landingSection = document.getElementById('landingPage');
const footer = document.querySelector('footer');

window.addEventListener('scroll', () => {
    const landingHeight = landingSection.offsetHeight;
    const scrollPosition = window.scrollY;

    if (scrollPosition > landingHeight) {
        floatingBtn.style.display = 'block';
    } else {
        floatingBtn.style.display = 'none';
    }

    
    const footerTop = footer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (footerTop < windowHeight) {
        floatingBtn.style.opacity = '0';
        floatingBtn.style.pointerEvents = 'none';
    } else {
        floatingBtn.style.opacity = '1';
        floatingBtn.style.pointerEvents = 'auto';
    }
});

const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
        alert("✅ Message sent successfully!");
        form.reset();
    } else {
        alert("⚠️ Oops! There was a problem submitting your form.");
    }
});

// const skillSection = document.querySelector('.backdropSkill');
// const bars = document.querySelectorAll('.skill li .bar span');

// const observer = new IntersectionObserver(
//   entries => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         bars.forEach(bar => bar.classList.add('animate'));
//         observer.unobserve(skillSection); // play once
//       }
//     });
//   },
//   {
//     threshold: 0.4 // triggers as user approaches
//   }
// );

// observer.observe(skillSection);


// const skillSection = document.querySelector('.backdropSkill');
// const bars = document.querySelectorAll('.skill li .bar span');

// const observer = new IntersectionObserver(
//   entries => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         bars.forEach((bar, index) => {
//           setTimeout(() => {
//             bar.classList.add('animate');
//           }, index * 250); // stagger effect
//         });

//         observer.unobserve(skillSection);
//       }
//     });
//   },
//   {
//     rootMargin: "-100px 0px -100px 0px", // triggers BEFORE full view
//     threshold: 0.1
//   }
// );

// observer.observe(skillSection);

document.addEventListener('DOMContentLoaded', () => {

  const skillSection = document.querySelector('.backdropSkill');
  const bars = document.querySelectorAll('.skill li .bar span');

  if (!skillSection) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          // Animate IN
          bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.classList.add('animate');
            }, index * 200);
          });
        } else {
          // Animate OUT (reverse)
          bars.forEach(bar => {
            bar.classList.remove('animate');
          });
        }

      });
    },
    {
      rootMargin: "-120px 0px -120px 0px",
      threshold: 0.2
    }
  );

  observer.observe(skillSection);
});

