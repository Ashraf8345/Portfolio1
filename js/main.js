 // Initialize AOS
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
      });

      // Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const targetId = this.getAttribute("href");
          if (targetId === "#") return;

          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });

            // Update active nav link
            document.querySelectorAll(".nav-link").forEach((link) => {
              link.classList.remove("active");
            });
            this.classList.add("active");
          }
        });
      });

      // Navbar background on scroll
      window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".navbar");
        if (window.scrollY > 50) {
          navbar.style.padding = "0.5rem 0";
          navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
        } else {
          navbar.style.padding = "1rem 0";
          navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
        }
      });

      // Form submission
      document
        .getElementById("contactForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          // Get form values
          const name = document.getElementById("name").value;
          const email = document.getElementById("email").value;
          const subject = document.getElementById("subject").value;
          const message = document.getElementById("message").value;

          // In a real application, you would send this data to a server
          // For demo purposes, we'll just show an alert
          alert(
            `Thank you ${name}! Your message has been sent. I'll get back to you at ${email} soon.`
          );

          // Reset form
          this.reset();
        });

      // Scroll animation for fade-in elements
      function checkScroll() {
        const elements = document.querySelectorAll(".fade-in");
        elements.forEach((element) => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;

          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add("visible");
          }
        });
      }

      window.addEventListener("scroll", checkScroll);
      checkScroll(); // Check on page load