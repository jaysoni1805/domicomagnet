document.addEventListener("DOMContentLoaded", () => {
  // Bind simple text elements
  document.querySelectorAll("[data-bind]").forEach(el => {
    const key = el.getAttribute("data-bind");
    if (siteData[key]) {
      el.innerHTML = siteData[key];
    }
  });

  // Bind links
  document.querySelectorAll("[data-bind-href]").forEach(el => {
    const key = el.getAttribute("data-bind-href");
    if (siteData.socialLinks && siteData.socialLinks[key]) {
      el.href = siteData.socialLinks[key];
    }
  });

  // Render Services
  const servicesContainer = document.getElementById("services-container");
  if (servicesContainer && siteData.services) {
    siteData.services.forEach(service => {
      const card = document.createElement("div");
      card.className = "service-card glass-panel fade-in-up";
      card.innerHTML = `
        <div class="service-category">${service.category}</div>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-description">${service.description}</p>
      `;
      servicesContainer.appendChild(card);
    });
  }

  // Render Testimonials (Marquee)
  const marqueeTrack = document.getElementById("marquee-track");
  if (marqueeTrack && siteData.testimonials) {
    // Duplicate testimonials to create an infinite scrolling effect
    const allTestimonials = [...siteData.testimonials, ...siteData.testimonials];
    allTestimonials.forEach(text => {
      const callout = document.createElement("div");
      callout.className = "testimonial-card";
      callout.innerHTML = `<p>"${text}"</p>`;
      marqueeTrack.appendChild(callout);
    });
  }

  // Handle Booking Modal
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.querySelector(".close-modal");
  
  document.querySelectorAll(".open-modal-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      modal.style.display = "flex";
      // Adding a small delay to trigger the opacity transition
      setTimeout(() => {
        modal.classList.add("show");
      }, 10);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("show");
      setTimeout(() => {
        modal.style.display = "none";
      }, 300); // match transition length
    });
  }

  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      setTimeout(() => {
        modal.style.display = "none";
      }, 300);
    }
  });

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });
});
