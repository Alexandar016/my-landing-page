let menuBtn = document.querySelector("#menu-btn");
let navbar = document.querySelector(".header .flex .navbar");

menuBtn.onclick = () => {
  menuBtn.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menuBtn.classList.remove("fa-times");
  navbar.classList.remove("active");
};

var swiper = new Swiper(".course-slider", {
  spaceBetween: 20,
  grabCursor: true,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    540: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".teachers-slider", {
  spaceBetween: 20,
  grabCursor: true,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    540: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".reviews-slider", {
  spaceBetween: 20,
  grabCursor: true,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    540: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

window.onscroll = () => {
  const gotopButton = document.querySelector(".gotop");
  const isBottomOfPage =
    window.innerHeight + window.scrollY >= document.body.scrollHeight;
  if (isBottomOfPage) {
    gotopButton.classList.add("active");
  } else {
    gotopButton.classList.remove("active");
  }
};
document.addEventListener("DOMContentLoaded", function () {
  var dropdownToggle = document.getElementById("coursesDropdown");
  var dropdownContent = document.getElementById("coursesDropdownContent");

  dropdownToggle.addEventListener("click", function () {
    dropdownContent.classList.toggle("show");
  });

  // Close dropdown when clicking outside of it or outside of navbar
  document.addEventListener("click", function (event) {
    var isClickInsideNavbar = event.target.closest(".navbar");
    if (
      !dropdownToggle.contains(event.target) &&
      !dropdownContent.contains(event.target) &&
      !isClickInsideNavbar
    ) {
      dropdownContent.classList.remove("show");
    }
  });
});

// Smooth-scroll to in-page sections and keep the URL clean (no #section in the address bar)
(function () {
  function cleanUrl() {
    history.replaceState(null, "", location.pathname + location.search);
  }

  function scrollToHash(hash, smooth) {
    var target = hash.length > 1 && document.querySelector(hash);
    if (!target) return false;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    cleanUrl();
    return true;
  }

  // Clicks on links such as <a href="#contact">
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var hash = link.getAttribute("href");
    if (scrollToHash(hash, true)) event.preventDefault();
  });

  // Arriving from another page, e.g. pages/courses.html#classes
  window.addEventListener("load", function () {
    if (location.hash) scrollToHash(location.hash, false);
  });
})();

// Radio options use <span> instead of <label>, so that Netlify's notification
// email shows the field name ("Tip časa") rather than the first option's text.
// This keeps the text clickable like a label would be.
document.querySelectorAll(".radio .radio-text").forEach(function (text) {
  text.addEventListener("click", function () {
    text.previousElementSibling.click();
  });
});
