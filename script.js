document.addEventListener("DOMContentLoaded", function () {
  const sidebar = document.querySelector(".sidebar");
  const toggleBtn = document.getElementById("toggleBtn");
  const menuLinks = document.querySelectorAll(".sidebar-menu a");
  let isCollapsed = false;

  // Initialize sidebar state based on screen size
  function initSidebar() {
    if (window.innerWidth <= 768) {
      // Mobile view - start collapsed by default
      sidebar.classList.add("collapsed");
      isCollapsed = true;
    } else {
      // Desktop view - start expanded by default
      sidebar.classList.remove("collapsed");
      isCollapsed = false;
    }
    updateToggleIcon();
  }

  // Update toggle button icon
  function updateToggleIcon() {
    const icon = toggleBtn.querySelector("i");
    if (isCollapsed) {
      icon.style.transform = "rotate(180deg)";
      icon.classList.replace("fa-chevron-left", "fa-chevron-right");
    } else {
      icon.style.transform = "rotate(0deg)";
      icon.classList.replace("fa-chevron-right", "fa-chevron-left");
    }
  }

  // Toggle sidebar function
  function toggleSidebar() {
    isCollapsed = !isCollapsed;
    sidebar.classList.toggle("collapsed");
    updateToggleIcon();

    // For mobile, handle the transform separately
    if (window.innerWidth <= 768) {
      sidebar.style.transform = isCollapsed ? "translateX(-100%)" : "translateX(0)";
    }
  }

  // Ripple effect function
  function createRipple(event, element) {
    const ripple = document.createElement("span");
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
    `;

    element.style.position = "relative";
    element.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Initialize on load
  initSidebar();

  // Handle toggle button click
  toggleBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleSidebar();
    createRipple(e, this);
  });

  // Close sidebar when clicking outside on mobile
  document.addEventListener("click", function (event) {
    if (
      window.innerWidth <= 768 &&
      !sidebar.contains(event.target) &&
      !toggleBtn.contains(event.target) &&
      !isCollapsed
    ) {
      toggleSidebar();
    }
  });

  // Handle window resize
  window.addEventListener("resize", function () {
    initSidebar();
  });

  // Active state management for menu links
  menuLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all links
      menuLinks.forEach((l) => l.classList.remove("active"));

      // Add active class to clicked link
      this.classList.add("active");

      // Add click animation
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });

  // Add CSS animation for ripple
  const style = document.createElement("style");
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && window.innerWidth <= 768) {
      isCollapsed = true;
      sidebar.classList.add("collapsed");
      updateToggleIcon();
    }
  });

  // Smooth scroll for better UX
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});