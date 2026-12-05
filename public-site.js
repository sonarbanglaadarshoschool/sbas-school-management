/* SBAS School Public Website */
(function () {
  "use strict";

  var root = document.getElementById("sbas-public-site");
  if (!root) return;

  var projectId = "sbas-2bfe2";
  var apiKey = "AIzaSyAQdGgN5WD1WQdmZvIZo7SNMeiBbycKagE";

  var studentLoginURL =
    "https://sonarbanglaadarshoschool.github.io/SBAS-Student-Portal/";

  var url =
    "https://firestore.googleapis.com/v1/projects/" +
    projectId +
    "/databases/(default)/documents/publicPortal/config?key=" +
    encodeURIComponent(apiKey);

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      function (c) {
        return {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        }[c];
      }
    );
  }

  function safeURL(value) {
    try {
      var parsed = new URL(String(value || "").trim());
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (e) {}
    return "";
  }

  function getValue(field) {
    if (!field) return "";
    if ("stringValue" in field) return field.stringValue;
    if ("booleanValue" in field) return field.booleanValue;
    if ("integerValue" in field) return Number(field.integerValue);
    if ("doubleValue" in field) return Number(field.doubleValue);
    if ("timestampValue" in field) return field.timestampValue;
    return "";
  }

  function decodeData(documentData) {
    var result = {};
    var fields = documentData.fields || {};

    Object.keys(fields).forEach(function (key) {
      result[key] = getValue(fields[key]);
    });

    return result;
  }

  function showError(message) {
    root.innerHTML =
      '<div class="error">' +
        "<h2>Website Loading Failed</h2>" +
        "<p>" + escapeHTML(message) + "</p>" +
        '<button class="retry" onclick="window.location.reload()">Try Again</button>' +
      "</div>";
  }

  function render(data) {
    if (data.publicEnabled === false) {
      root.innerHTML =
        '<div class="error">School website is temporarily unavailable.</div>';
      return;
    }

    var schoolName =
      data.publicSchoolNameEn ||
      data.publicSchoolName ||
      "Sonar Bangla Adarsho School";

    var logo = safeURL(data.publicLogoURL);
    var banner = safeURL(data.publicBannerURL);
    var aboutImage = safeURL(data.publicAboutImageURL);

    var admissionURL =
      safeURL(data.publicAdmissionURL) ||
      "https://sonarbanglaadarshoschool.github.io/sbas-school-management/admission.html";

    var facebookURL = safeURL(data.publicFacebookURL);
    var youtubeURL = safeURL(data.publicYoutubeURL);
    var websiteURL = safeURL(data.publicWebsiteURL);

    var gallery = [];

    for (var i = 1; i <= 6; i++) {
      var image = safeURL(data["publicGallery" + i]);
      if (image) gallery.push(image);
    }

    var galleryHTML = gallery.map(function (image, index) {
      return (
        '<img src="' + escapeHTML(image) +
        '" alt="School Gallery ' + (index + 1) +
        '" loading="lazy">'
      );
    }).join("");

    root.innerHTML =

      /* HEADER */
      '<header class="site-header">' +
        '<div class="wrap head">' +

          '<a class="brand" href="#home">' +
            (logo
              ? '<img src="' + escapeHTML(logo) + '" alt="School Logo">'
              : "") +
            '<span>' +
              '<strong>' + escapeHTML(schoolName) + '</strong>' +
              '<small>Education • Discipline • Excellence</small>' +
            '</span>' +
          '</a>' +

          '<button class="menu" type="button" aria-label="Open menu">☰ Menu</button>' +

          '<nav class="nav">' +
            '<a href="#home">Home</a>' +
            '<a href="#about">About</a>' +
            '<a href="#notice">Notice</a>' +
            '<a href="#gallery">Gallery</a>' +
            '<a href="#contact">Contact</a>' +
            '<a class="student-login" href="' +
              escapeHTML(studentLoginURL) +
              '">Student Login</a>' +
          '</nav>' +

        '</div>' +
      '</header>' +

      '<main>' +

        /* HERO */
        '<section id="home" class="hero"' +
          (banner
            ? ' style="background-image:linear-gradient(120deg,#092b45d9,#14577bb0),url(\'' +
              escapeHTML(banner) + '\')"'
            : '') +
        '>' +

          '<div class="wrap hero-inner">' +
            '<h1>' +
              escapeHTML(
                data.publicHeroTitle ||
                data.publicTitle ||
                schoolName
              ) +
            '</h1>' +

            '<p>' +
              escapeHTML(
                data.publicHeroSubtitle ||
                data.publicSubtitle ||
                "Welcome to our school."
              ) +
            '</p>' +

            (data.publicAdmissionOpen === false
              ? '<span class="btn white">Admission Closed</span>'
              : '<a class="btn" href="' +
                escapeHTML(admissionURL) +
                '">Online Admission</a>') +

            '<a class="btn white" href="' +
              escapeHTML(studentLoginURL) +
              '">Student Login</a>' +

          '</div>' +
        '</section>' +

        /* NOTICE */
        (data.publicNotice
          ? '<section id="notice" class="section soft">' +
              '<div class="wrap">' +
                '<h2>Notice & Announcements</h2>' +
                '<div class="notice">' +
                  escapeHTML(data.publicNotice) +
                '</div>' +
              '</div>' +
            '</section>'
          : '') +

        /* ABOUT */
        '<section id="about" class="section">' +
          '<div class="wrap">' +
            '<h2>About Our School</h2>' +

            '<div class="about">' +

              (aboutImage
                ? '<img src="' + escapeHTML(aboutImage) +
                  '" alt="School Campus" loading="lazy">'
                : '') +

              '<div class="about-copy">' +
                escapeHTML(
                  data.publicAbout ||
                  ("Welcome to " + schoolName + ".")
                ) +
              '</div>' +

            '</div>' +
          '</div>' +
        '</section>' +

        /* GALLERY */
        (galleryHTML
          ? '<section id="gallery" class="section soft">' +
              '<div class="wrap">' +
                '<h2>School Gallery</h2>' +
                '<div class="gallery">' +
                  galleryHTML +
                '</div>' +
              '</div>' +
            '</section>'
          : '') +

        /* CONTACT */
        '<section id="contact" class="section contact">' +
          '<div class="wrap">' +
            '<h2>Contact Us</h2>' +

            '<div class="contact-grid">' +

              '<div class="contact-card">' +
                '<b>Address</b>' +
                '<p>' + escapeHTML(data.publicAddress || "") + '</p>' +
              '</div>' +

              '<div class="contact-card">' +
                '<b>Phone & Email</b>' +
                '<p>' + escapeHTML(data.publicPhone || "") + '</p>' +
                '<p>' + escapeHTML(data.publicEmail || "") + '</p>' +
              '</div>' +

              '<div class="contact-card">' +
                '<b>Admission</b>' +
                (data.publicAdmissionOpen === false
                  ? '<p>Admission is currently closed.</p>'
                  : '<a class="btn" href="' +
                    escapeHTML(admissionURL) +
                    '">Apply Now</a>') +
              '</div>' +

            '</div>' +

            '<div class="social">' +
              (facebookURL
                ? '<a href="' + escapeHTML(facebookURL) +
                  '" target="_blank" rel="noopener">Facebook</a>'
                : '') +

              (youtubeURL
                ? '<a href="' + escapeHTML(youtubeURL) +
                  '" target="_blank" rel="noopener">YouTube</a>'
                : '') +

              (websiteURL
                ? '<a href="' + escapeHTML(websiteURL) +
                  '" target="_blank" rel="noopener">Website</a>'
                : '') +
            '</div>' +

          '</div>' +
        '</section>' +

      '</main>' +

      /* FOOTER */
      '<footer class="footer">' +
        '© ' + new Date().getFullYear() +
        ' ' + escapeHTML(schoolName) +
        '. All Rights Reserved.' +
      '</footer>';

    /* MOBILE MENU */
    var menuButton = root.querySelector(".menu");
    var nav = root.querySelector(".nav");

    if (menuButton && nav) {
      menuButton.addEventListener("click", function () {
        nav.classList.toggle("open");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
        });
      });
    }
  }

  function loadWebsite() {
    root.innerHTML =
      '<div class="loading">Loading school website...</div>';

    var controller = window.AbortController
      ? new AbortController()
      : null;

    var timer = setTimeout(function () {
      if (controller) controller.abort();
      showError("Firebase response timeout. Please check your internet connection.");
    }, 15000);

    fetch(url, {
      method: "GET",
      cache: "no-store",
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (!response.ok) {
          return response.json().catch(function () {
            return {};
          }).then(function (body) {
            var detail =
              body.error && body.error.message
                ? body.error.message
                : "";

            throw new Error(
              "Firebase HTTP " + response.status +
              (detail ? ": " + detail : "")
            );
          });
        }

        return response.json();
      })
      .then(function (documentData) {
        clearTimeout(timer);

        if (!documentData.fields) {
          throw new Error(
            "publicPortal/config document not found in Firestore."
          );
        }

        render(decodeData(documentData));
      })
      .catch(function (error) {
        clearTimeout(timer);
        console.error("SBAS Website Error:", error);

        showError(
          error.message || "Unable to connect to Firebase."
        );
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadWebsite, {
      once: true
    });
  } else {
    loadWebsite();
  }

})();
