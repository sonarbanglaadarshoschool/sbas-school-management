/* SBAS School Public Website */
(function () {
  "use strict";

  var root = document.getElementById("sbas-public-site");

  if (!root) {
    console.error("SBAS: Website container not found.");
    return;
  }

  var projectId = "sbas-2bfe2";
  var apiKey = "AIzaSyAQdGgN5WD1WQdmZvIZo7SNMeiBbycKagE";

  var url =
    "https://firestore.googleapis.com/v1/projects/" +
    projectId +
    "/databases/(default)/documents/publicPortal/config?key=" +
    encodeURIComponent(apiKey);

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      function (char) {
        return {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        }[char];
      }
    );
  }

  function safeURL(value) {
    try {
      var parsed = new URL(String(value || "").trim());

      if (
        parsed.protocol === "https:" ||
        parsed.protocol === "http:"
      ) {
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
      '<div class="sbas-error">' +
        "<h2>Website Loading Failed</h2>" +
        "<p>" + escapeHTML(message) + "</p>" +
        '<button onclick="window.location.reload()">Try Again</button>' +
      "</div>";
  }

  function render(data) {
    if (data.publicEnabled === false) {
      root.innerHTML =
        '<div class="sbas-error">School website is temporarily unavailable.</div>';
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
      '<header class="sbas-header">' +
        '<div class="sbas-container sbas-head">' +

          '<a class="sbas-brand" href="#home">' +
            (logo
              ? '<img src="' + escapeHTML(logo) + '" alt="School Logo">'
              : "") +
            "<span>" + escapeHTML(schoolName) + "</span>" +
          "</a>" +

          '<nav class="sbas-nav">' +
            '<a href="#home">Home</a>' +
            '<a href="#about">About</a>' +
            '<a href="#notice">Notice</a>' +
            '<a href="#gallery">Gallery</a>' +
            '<a href="#contact">Contact</a>' +
          "</nav>" +

        "</div>" +
      "</header>" +

      '<main>' +

        '<section id="home" class="sbas-hero">' +
          '<div class="sbas-container">' +
            '<h1>' +
              escapeHTML(
                data.publicHeroTitle ||
                data.publicTitle ||
                schoolName
              ) +
            "</h1>" +

            "<p>" +
              escapeHTML(
                data.publicHeroSubtitle ||
                data.publicSubtitle ||
                "Welcome to our school."
              ) +
            "</p>" +

            (data.publicAdmissionOpen === false
              ? ""
              : '<a class="sbas-button" href="' +
                escapeHTML(admissionURL) +
                '" target="_blank" rel="noopener">Online Admission</a>') +

          "</div>" +
        "</section>" +

        (data.publicNotice
          ? '<section id="notice" class="sbas-section">' +
              '<div class="sbas-container">' +
                "<h2>Notice & Announcements</h2>" +
                '<div class="sbas-notice">' +
                  escapeHTML(data.publicNotice) +
                "</div>" +
              "</div>" +
            "</section>"
          : "") +

        '<section id="about" class="sbas-section">' +
          '<div class="sbas-container">' +
            "<h2>About Our School</h2>" +

            '<div class="sbas-about">' +
              (aboutImage
                ? '<img src="' + escapeHTML(aboutImage) +
                  '" alt="School Campus" loading="lazy">'
                : "") +

              "<p>" +
                escapeHTML(
                  data.publicAbout ||
                  ("Welcome to " + schoolName + ".")
                ) +
              "</p>" +
            "</div>" +

          "</div>" +
        "</section>" +

        (galleryHTML
          ? '<section id="gallery" class="sbas-section sbas-soft">' +
              '<div class="sbas-container">' +
                "<h2>School Gallery</h2>" +
                '<div class="sbas-gallery">' +
                  galleryHTML +
                "</div>" +
              "</div>" +
            "</section>"
          : "") +

        '<section id="contact" class="sbas-section">' +
          '<div class="sbas-container">' +
            "<h2>Contact Us</h2>" +

            '<div class="sbas-contact">' +

              "<div>" +
                "<h3>Address</h3>" +
                "<p>" + escapeHTML(data.publicAddress || "") + "</p>" +
              "</div>" +

              "<div>" +
                "<h3>Phone</h3>" +
                "<p>" + escapeHTML(data.publicPhone || "") + "</p>" +
                "<p>" + escapeHTML(data.publicEmail || "") + "</p>" +
              "</div>" +

              "<div>" +
                "<h3>Admission</h3>" +
                (data.publicAdmissionOpen === false
                  ? "<p>Admission is currently closed.</p>"
                  : '<a class="sbas-button" href="' +
                    escapeHTML(admissionURL) +
                    '" target="_blank" rel="noopener">Apply Now</a>') +
              "</div>" +

            "</div>" +

          "</div>" +
        "</section>" +

      "</main>" +

      '<footer class="sbas-footer">' +
        "© " + new Date().getFullYear() +
        " " + escapeHTML(schoolName) +
        ". All Rights Reserved." +
      "</footer>";

    var hero = root.querySelector(".sbas-hero");

    if (hero && banner) {
      hero.style.backgroundImage =
        "linear-gradient(rgba(8,35,60,.78),rgba(8,35,60,.65)),url('" +
        banner.replace(/'/g, "%27") +
        "')";
    }
  }

  function loadWebsite() {
    root.innerHTML =
      '<div class="sbas-loading">Loading school website...</div>';

    var controller =
      window.AbortController
        ? new AbortController()
        : null;

    var timer = setTimeout(function () {
      if (controller) controller.abort();

      showError(
        "Firebase response timeout. Please check your internet connection."
      );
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
              "Firebase HTTP " +
              response.status +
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
    document.addEventListener(
      "DOMContentLoaded",
      loadWebsite,
      { once: true }
    );
  } else {
    loadWebsite();
  }

})();
