/**
 * =========================================================================
 * LOGIKA INTERAKTIF WEBSITE KOST BATIO PURWOKERTO
 * Kompatibel dengan Node.js v14+ (tanpa sintaks ES2021+)
 * =========================================================================
 */

(function () {
  "use strict";

  var data = window.KOST_BATIO_DATA;
  if (!data) {
    return;
  }

  var state = {
    genderFilter: "all",
    bathroomFilter: "all",
    lastFocusedElement: null,
    lightboxIndex: -1
  };

  var ICONS = {
    wifi: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    bike: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h3"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  /* -----------------------------------------------------------------------
     HELPERS
     ----------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message) {
    var phone = String(data.brand.whatsappNumber || "").replace(/[^0-9]/g, "");
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }

  function getStatusClass(status) {
    var lower = String(status || "").toLowerCase();
    if (lower.indexOf("penuh") !== -1) {
      return "status-full";
    }
    if (lower.indexOf("terbatas") !== -1) {
      return "status-limited";
    }
    return "status-available";
  }

  function getGenderClass(gender) {
    return gender === "putri" ? "pill-putri" : "pill-putra";
  }

  function findPropertyById(unitId) {
    var i;
    for (i = 0; i < data.properties.length; i += 1) {
      if (data.properties[i].id === unitId) {
        return data.properties[i];
      }
    }
    return null;
  }

  function formatDateIndo(isoDate) {
    if (!isoDate) {
      return "";
    }
    var parts = isoDate.split("-");
    if (parts.length !== 3) {
      return isoDate;
    }
    var months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    var monthIndex = parseInt(parts[1], 10) - 1;
    var day = parseInt(parts[2], 10);
    if (isNaN(monthIndex) || isNaN(day) || monthIndex < 0 || monthIndex > 11) {
      return isoDate;
    }
    return day + " " + months[monthIndex] + " " + parts[0];
  }

  /* -----------------------------------------------------------------------
     BRAND & GENERAL WHATSAPP LINKS
     ----------------------------------------------------------------------- */
  function hydrateBrandInfo() {
    var managerNodes = document.querySelectorAll(".js-manager-name");
    var waDisplayNodes = document.querySelectorAll(".js-wa-display");
    var surveyNodes = document.querySelectorAll(".js-survey-hours");
    var generalWaLinks = document.querySelectorAll(".js-wa-general");
    var i;

    for (i = 0; i < managerNodes.length; i += 1) {
      managerNodes[i].textContent = data.brand.managerName;
    }
    for (i = 0; i < waDisplayNodes.length; i += 1) {
      waDisplayNodes[i].textContent = data.brand.whatsappDisplay;
    }
    for (i = 0; i < surveyNodes.length; i += 1) {
      surveyNodes[i].textContent = data.brand.surveyHours;
    }

    var generalMessage =
      "Halo " + data.brand.managerName + ", saya ingin bertanya informasi ketersediaan kamar di Kost Batio Purwokerto.";
    var generalUrl = buildWhatsAppUrl(generalMessage);
    for (i = 0; i < generalWaLinks.length; i += 1) {
      generalWaLinks[i].setAttribute("href", generalUrl);
    }

    var areaEl = document.getElementById("location-area-text");
    if (areaEl) {
      areaEl.textContent = data.brand.area;
    }

    var mapsLink = document.getElementById("open-maps-link");
    if (mapsLink && data.brand.mapsUrl) {
      mapsLink.setAttribute("href", data.brand.mapsUrl);
    }

    var gmapsEmbed = document.getElementById("gmaps-embed");
    if (gmapsEmbed && data.brand.mapsEmbedUrl) {
      gmapsEmbed.setAttribute("src", data.brand.mapsEmbedUrl);
    }

    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -----------------------------------------------------------------------
     KATALOG 3 KOST & FILTER
     ----------------------------------------------------------------------- */
  function getFilteredProperties() {
    return data.properties.filter(function (prop) {
      var genderMatch =
        state.genderFilter === "all" || prop.gender === state.genderFilter;
      var bathroomMatch =
        state.bathroomFilter === "all" ||
        prop.rooms.some(function (room) {
          return room.bathroomType === state.bathroomFilter;
        });
      return genderMatch && bathroomMatch;
    });
  }

  function renderProperties() {
    var grid = document.getElementById("kost-grid");
    var emptyState = document.getElementById("empty-state");
    var statusText = document.getElementById("filter-status");
    if (!grid) {
      return;
    }

    var filtered = getFilteredProperties();
    if (statusText) {
      statusText.textContent =
        "Menampilkan " + filtered.length + " dari " + data.properties.length + " unit Kost Batio";
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyState) {
        emptyState.hidden = false;
      }
      return;
    }

    if (emptyState) {
      emptyState.hidden = true;
    }

    var html = filtered.map(function (prop) {
      var tagsHtml = prop.tags
        .slice(0, 4)
        .map(function (tag) {
          return '<span class="tag-item">' + escapeHtml(tag) + "</span>";
        })
        .join("");

      var roomRowsHtml = prop.rooms
        .map(function (room) {
          return (
            '<div class="room-preview-row">' +
            "<span>" + escapeHtml(room.name) + "</span>" +
            "<strong>" + escapeHtml(room.priceFormatted) + "</strong>" +
            "</div>"
          );
        })
        .join("");

      var waMsg =
        "Halo " +
        data.brand.managerName +
        ", saya tertarik dengan " +
        prop.name +
        " (" +
        prop.alias +
        "). Apakah masih ada kamar tersedia?";

      return (
        '<article class="kost-card">' +
        '<div class="kost-card-media">' +
        '<img src="' + escapeHtml(prop.image) + '" alt="' + escapeHtml(prop.imageAlt) + '" loading="lazy" />' +
        '<div class="card-media-badges">' +
        '<span class="pill ' + getGenderClass(prop.gender) + '">' + escapeHtml(prop.genderLabel) + "</span>" +
        '<span class="status-badge ' + getStatusClass(prop.availabilityStatus) + '">' + escapeHtml(prop.availabilityStatus) + "</span>" +
        "</div>" +
        "</div>" +
        '<div class="kost-card-body">' +
        '<div class="unit-code">' + escapeHtml(prop.code) + "</div>" +
        "<h3>" + escapeHtml(prop.name) + "</h3>" +
        '<div class="unit-alias">' + escapeHtml(prop.alias) + "</div>" +
        '<div class="unit-location">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
        "<span>" + escapeHtml(prop.locationShort) + "</span>" +
        "</div>" +
        '<p class="unit-desc">' + escapeHtml(prop.shortDescription) + "</p>" +
        '<div class="tag-list">' + tagsHtml + "</div>" +
        '<div class="room-preview-list">' + roomRowsHtml + "</div>" +
        '<div class="kost-card-footer">' +
        '<div class="price-block">' +
        "<small>Mulai dari</small>" +
        "<strong>" + escapeHtml(prop.startingPriceFormatted) + "<span>/bln</span></strong>" +
        "</div>" +
        '<div class="card-actions">' +
        '<button type="button" class="btn btn-primary btn-sm js-open-detail" data-unit-id="' + escapeHtml(prop.id) + '">Lihat Detail</button>' +
        '<a href="' + escapeHtml(buildWhatsAppUrl(waMsg)) + '" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">Tanya WA</a>' +
        "</div>" +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    grid.innerHTML = html;
  }

  function setupFilters() {
    var genderBtns = document.querySelectorAll("[data-filter-gender]");
    var bathroomBtns = document.querySelectorAll("[data-filter-bathroom]");
    var resetBtn = document.getElementById("reset-filter-btn");
    var i;

    function updateActiveButtons(list, attr, activeValue) {
      var idx;
      for (idx = 0; idx < list.length; idx += 1) {
        var btn = list[idx];
        var isActive = btn.getAttribute(attr) === activeValue;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      }
    }

    for (i = 0; i < genderBtns.length; i += 1) {
      genderBtns[i].addEventListener("click", function () {
        state.genderFilter = this.getAttribute("data-filter-gender");
        updateActiveButtons(genderBtns, "data-filter-gender", state.genderFilter);
        renderProperties();
      });
    }

    for (i = 0; i < bathroomBtns.length; i += 1) {
      bathroomBtns[i].addEventListener("click", function () {
        state.bathroomFilter = this.getAttribute("data-filter-bathroom");
        updateActiveButtons(bathroomBtns, "data-filter-bathroom", state.bathroomFilter);
        renderProperties();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.genderFilter = "all";
        state.bathroomFilter = "all";
        updateActiveButtons(genderBtns, "data-filter-gender", "all");
        updateActiveButtons(bathroomBtns, "data-filter-bathroom", "all");
        renderProperties();
      });
    }

    updateActiveButtons(genderBtns, "data-filter-gender", "all");
    updateActiveButtons(bathroomBtns, "data-filter-bathroom", "all");
  }

  /* -----------------------------------------------------------------------
     TABEL PERBANDINGAN
     ----------------------------------------------------------------------- */
  function renderComparisonTable() {
    var tbody = document.getElementById("comparison-body");
    if (!tbody) {
      return;
    }

    var props = data.properties;
    var rows = [
      {
        label: "Kategori Penghuni",
        getValue: function (p) {
          return '<span class="pill ' + getGenderClass(p.gender) + '">' + escapeHtml(p.genderLabel) + "</span>";
        }
      },
      {
        label: "Area Lokasi",
        getValue: function (p) {
          return escapeHtml(p.locationShort);
        }
      },
      {
        label: "Harga Mulai",
        getValue: function (p) {
          return "<strong>" + escapeHtml(p.startingPriceFormatted) + "</strong> / bulan";
        }
      },
      {
        label: "Pilihan Tipe Kamar",
        getValue: function (p) {
          return p.rooms
            .map(function (r) {
              return escapeHtml(r.bathroomLabel) + " (" + escapeHtml(r.priceFormatted) + ")";
            })
            .join("<br />");
        }
      },
      {
        label: "Akses & Keamanan",
        getValue: function (p) {
          return escapeHtml(p.accessHours);
        }
      },
      {
        label: "Internet / Wi-Fi",
        getValue: function (p) {
          return escapeHtml(p.wifi);
        }
      },
      {
        label: "Parkir Kendaraan",
        getValue: function (p) {
          return escapeHtml(p.parking);
        }
      },
      {
        label: "Aksi Cepat",
        getValue: function (p) {
          return (
            '<button type="button" class="btn btn-secondary btn-sm js-open-detail" data-unit-id="' +
            escapeHtml(p.id) +
            '">Lihat Detail</button>'
          );
        }
      }
    ];

    tbody.innerHTML = rows
      .map(function (row) {
        var cells = props
          .map(function (prop) {
            return "<td>" + row.getValue(prop) + "</td>";
          })
          .join("");
        return "<tr><td>" + escapeHtml(row.label) + "</td>" + cells + "</tr>";
      })
      .join("");
  }

  /* -----------------------------------------------------------------------
     FASILITAS, LOKASI, TESTIMONI, FAQ, FOOTER
     ----------------------------------------------------------------------- */
  function renderFacilities() {
    var container = document.getElementById("facilities-grid");
    if (!container) {
      return;
    }
    container.innerHTML = data.sharedHighlights
      .map(function (item) {
        var iconSvg = ICONS[item.icon] || ICONS.leaf;
        return (
          '<div class="facility-card">' +
          '<div class="facility-icon">' + iconSvg + "</div>" +
          "<h3>" + escapeHtml(item.title) + "</h3>" +
          "<p>" + escapeHtml(item.description) + "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderGallery() {
    var grid = document.getElementById("gallery-grid");
    var items = data.gallery || [];
    if (!grid || !items.length) {
      return;
    }
    grid.innerHTML = items
      .map(function (item, idx) {
        return (
          '<button type="button" class="gallery-card js-open-lightbox" data-gallery-index="' + idx + '" aria-label="Perbesar foto: ' + escapeHtml(item.title) + '">' +
          '<div class="gallery-card-media">' +
          '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.alt) + '" loading="lazy" />' +
          '<span class="gallery-zoom-badge">Lihat</span>' +
          "</div>" +
          '<div class="gallery-card-caption">' +
          "<small>" + escapeHtml(item.category) + "</small>" +
          "<strong>" + escapeHtml(item.title) + "</strong>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");
  }

  function showLightboxImage(index) {
    var items = data.gallery || [];
    if (!items.length) {
      return;
    }
    var wrapped = (index + items.length) % items.length;
    state.lightboxIndex = wrapped;
    var item = items[wrapped];

    var img = document.getElementById("lightbox-img");
    var cat = document.getElementById("lightbox-category");
    var title = document.getElementById("lightbox-title");
    var counter = document.getElementById("lightbox-counter");

    if (img) {
      img.setAttribute("src", item.image);
      img.setAttribute("alt", item.alt);
    }
    if (cat) {
      cat.textContent = item.category;
    }
    if (title) {
      title.textContent = item.title;
    }
    if (counter) {
      counter.textContent = (wrapped + 1) + " / " + items.length;
    }
  }

  function openLightbox(index) {
    var lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox || !data.gallery || !data.gallery.length) {
      return;
    }
    state.lastFocusedElement = document.activeElement;
    showLightboxImage(index);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    var dialog = lightbox.querySelector(".lightbox-dialog");
    if (dialog) {
      dialog.focus();
    }
  }

  function closeLightbox() {
    var lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox || lightbox.hidden) {
      return;
    }
    lightbox.hidden = true;
    var modal = document.getElementById("kost-modal");
    if (!modal || modal.hidden) {
      document.body.classList.remove("no-scroll");
    }
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function setupLightbox() {
    var closeBtn = document.getElementById("lightbox-close-btn");
    var backdrop = document.getElementById("lightbox-backdrop");
    var prevBtn = document.getElementById("lightbox-prev-btn");
    var nextBtn = document.getElementById("lightbox-next-btn");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeLightbox);
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showLightboxImage(state.lightboxIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showLightboxImage(state.lightboxIndex + 1);
      });
    }

    document.addEventListener("click", function (event) {
      var card = event.target.closest(".js-open-lightbox");
      if (card) {
        var idx = parseInt(card.getAttribute("data-gallery-index"), 10);
        if (!isNaN(idx)) {
          openLightbox(idx);
        }
      }
    });
  }

  function renderNearbyPlaces() {
    var list = document.getElementById("nearby-list");
    if (!list) {
      return;
    }
    list.innerHTML = data.nearbyPlaces
      .map(function (place) {
        return (
          '<li class="nearby-item">' +
          "<div><strong>" + escapeHtml(place.name) + "</strong>" +
          "<small>" + escapeHtml(place.category) + "</small></div>" +
          '<span class="nearby-time">' + escapeHtml(place.time) + "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderTestimonials() {
    var grid = document.getElementById("testimonials-grid");
    if (!grid) {
      return;
    }
    grid.innerHTML = data.testimonials
      .map(function (item) {
        return (
          '<article class="testimonial-card">' +
          '<p class="testimonial-quote">' + escapeHtml(item.quote) + "</p>" +
          '<div class="testimonial-author">' +
          "<strong>" + escapeHtml(item.name) + "</strong>" +
          "<small>" + escapeHtml(item.role) + " &bull; " + escapeHtml(item.unit) + "</small>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderFaqs() {
    var list = document.getElementById("faq-list");
    if (!list) {
      return;
    }
    list.innerHTML = data.faqs
      .map(function (faq, idx) {
        var panelId = "faq-panel-" + idx;
        var triggerId = "faq-trigger-" + idx;
        return (
          '<div class="faq-item">' +
          '<button type="button" class="faq-trigger" id="' + triggerId + '" aria-expanded="false" aria-controls="' + panelId + '">' +
          "<span>" + escapeHtml(faq.question) + "</span>" +
          '<span class="faq-icon" aria-hidden="true">+</span>' +
          "</button>" +
          '<div class="faq-panel" id="' + panelId + '" role="region" aria-labelledby="' + triggerId + '">' +
          '<div class="faq-panel-inner">' + escapeHtml(faq.answer) + "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    var triggers = list.querySelectorAll(".faq-trigger");
    var i;
    for (i = 0; i < triggers.length; i += 1) {
      triggers[i].addEventListener("click", function () {
        var item = this.parentElement;
        var panel = item.querySelector(".faq-panel");
        var isOpen = item.classList.contains("is-open");

        var allItems = list.querySelectorAll(".faq-item");
        var j;
        for (j = 0; j < allItems.length; j += 1) {
          allItems[j].classList.remove("is-open");
          allItems[j].querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
          allItems[j].querySelector(".faq-panel").style.maxHeight = null;
        }

        if (!isOpen) {
          item.classList.add("is-open");
          this.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    }
  }

  function renderFooterUnits() {
    var list = document.getElementById("footer-units-list");
    if (!list) {
      return;
    }
    list.innerHTML = data.properties
      .map(function (prop) {
        return (
          '<li><a href="#daftar-kost" class="js-open-detail" data-unit-id="' +
          escapeHtml(prop.id) +
          '">' +
          escapeHtml(prop.name) +
          " (" +
          escapeHtml(prop.genderLabel) +
          ")</a></li>"
        );
      })
      .join("");
  }

  /* -----------------------------------------------------------------------
     MODAL DETAIL UNIT KOST
     ----------------------------------------------------------------------- */
  function openModal(unitId) {
    var prop = findPropertyById(unitId);
    var modal = document.getElementById("kost-modal");
    var content = document.getElementById("modal-content");
    if (!prop || !modal || !content) {
      return;
    }

    state.lastFocusedElement = document.activeElement;

    var roomsHtml = prop.rooms
      .map(function (room) {
        var highlightsHtml = room.highlights
          .map(function (h) {
            return "<li>" + escapeHtml(h) + "</li>";
          })
          .join("");

        var waMsg =
          "Halo " +
          data.brand.managerName +
          ", saya ingin menanyakan ketersediaan dan booking:\n" +
          "- Unit: " + prop.name + " (" + prop.alias + ")\n" +
          "- Tipe Kamar: " + room.name + " (" + room.priceFormatted + room.period + ")\n" +
          "Terima kasih.";

        return (
          '<div class="modal-room-card">' +
          '<div class="modal-room-head">' +
          "<h4>" + escapeHtml(room.name) + "</h4>" +
          '<span class="status-badge ' + getStatusClass(room.status) + '">' + escapeHtml(room.status) + "</span>" +
          "</div>" +
          '<div class="modal-room-size">Estimasi ukuran: ' + escapeHtml(room.size) + "</div>" +
          '<div class="modal-room-price">' + escapeHtml(room.priceFormatted) + "<span>" + escapeHtml(room.period) + "</span></div>" +
          '<ul class="modal-list">' + highlightsHtml + "</ul>" +
          '<a href="' + escapeHtml(buildWhatsAppUrl(waMsg)) + '" class="btn btn-primary btn-sm btn-block" target="_blank" rel="noopener noreferrer">Pilih Kamar Ini via WA</a>' +
          "</div>"
        );
      })
      .join("");

    var roomFacHtml = prop.roomFacilities
      .map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      })
      .join("");

    var sharedFacHtml = prop.sharedFacilities
      .map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      })
      .join("");

    var rulesHtml = prop.rules
      .map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      })
      .join("");

    content.innerHTML =
      '<div class="modal-hero">' +
      '<img src="' + escapeHtml(prop.image) + '" alt="' + escapeHtml(prop.imageAlt) + '" />' +
      "</div>" +
      '<div class="modal-body">' +
      '<div class="modal-meta-row">' +
      '<span class="pill ' + getGenderClass(prop.gender) + '">' + escapeHtml(prop.genderLabel) + "</span>" +
      '<span class="status-badge ' + getStatusClass(prop.availabilityStatus) + '">' + escapeHtml(prop.availabilityStatus) + "</span>" +
      '<span class="tag-item">' + escapeHtml(prop.accessHours) + "</span>" +
      "</div>" +
      '<h2 id="modal-title">' + escapeHtml(prop.name) + "</h2>" +
      '<p class="modal-subtitle">' + escapeHtml(prop.alias) + " &bull; " + escapeHtml(prop.address) + "</p>" +
      '<p class="modal-desc">' + escapeHtml(prop.fullDescription) + "</p>" +
      '<h3 class="modal-section-title">Pilihan Tipe Kamar &amp; Tarif</h3>' +
      '<div class="modal-rooms-grid">' + roomsHtml + "</div>" +
      '<div class="modal-two-col">' +
      "<div>" +
      '<h3 class="modal-section-title">Fasilitas Kamar</h3>' +
      '<ul class="modal-list">' + roomFacHtml + "</ul>" +
      "</div>" +
      "<div>" +
      '<h3 class="modal-section-title">Fasilitas Bersama</h3>' +
      '<ul class="modal-list">' + sharedFacHtml + "</ul>" +
      "</div>" +
      "</div>" +
      '<h3 class="modal-section-title">Peraturan Singkat Kost</h3>' +
      '<ul class="modal-list">' + rulesHtml + "</ul>" +
      '<div class="modal-actions-bottom">' +
      '<button type="button" class="btn btn-primary js-prefill-booking" data-unit-id="' + escapeHtml(prop.id) + '">Jadwalkan Survei Unit Ini</button>' +
      '<a href="' + escapeHtml(prop.mapsUrl || data.brand.mapsUrl) + '" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Lihat Lokasi di Maps</a>' +
      "</div>" +
      "</div>";

    modal.hidden = false;
    document.body.classList.add("no-scroll");

    var dialog = modal.querySelector(".modal-dialog");
    if (dialog) {
      dialog.scrollTop = 0;
      dialog.focus();
    }
  }

  function closeModal() {
    var modal = document.getElementById("kost-modal");
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function setupModalEvents() {
    var closeBtn = document.getElementById("modal-close-btn");
    var backdrop = document.getElementById("modal-backdrop");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeModal);
    }

    document.addEventListener("click", function (event) {
      var detailBtn = event.target.closest(".js-open-detail");
      if (detailBtn) {
        event.preventDefault();
        openModal(detailBtn.getAttribute("data-unit-id"));
        return;
      }

      var prefillBtn = event.target.closest(".js-prefill-booking");
      if (prefillBtn) {
        var unitId = prefillBtn.getAttribute("data-unit-id");
        closeModal();
        var unitSelect = document.getElementById("booking-unit");
        if (unitSelect && unitId) {
          unitSelect.value = unitId;
          populateRoomSelect(unitId);
        }
        var bookingSection = document.getElementById("booking");
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: "smooth" });
        }
        var nameInput = document.getElementById("booking-name");
        if (nameInput) {
          setTimeout(function () {
            nameInput.focus();
          }, 350);
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      var lightbox = document.getElementById("gallery-lightbox");
      var isLightboxOpen = lightbox && !lightbox.hidden;
      if (event.key === "Escape") {
        closeLightbox();
        closeModal();
        closeDrawer();
      } else if (isLightboxOpen && event.key === "ArrowLeft") {
        showLightboxImage(state.lightboxIndex - 1);
      } else if (isLightboxOpen && event.key === "ArrowRight") {
        showLightboxImage(state.lightboxIndex + 1);
      }
    });
  }

  /* -----------------------------------------------------------------------
     FORM BOOKING / SURVEI WHATSAPP
     ----------------------------------------------------------------------- */
  function populateUnitSelect() {
    var unitSelect = document.getElementById("booking-unit");
    if (!unitSelect) {
      return;
    }
    unitSelect.innerHTML = data.properties
      .map(function (prop) {
        return (
          '<option value="' + escapeHtml(prop.id) + '">' +
          escapeHtml(prop.name) + " — " + escapeHtml(prop.genderLabel) +
          "</option>"
        );
      })
      .join("");

    if (data.properties.length > 0) {
      populateRoomSelect(data.properties[0].id);
    }
  }

  function populateRoomSelect(unitId) {
    var roomSelect = document.getElementById("booking-room");
    var prop = findPropertyById(unitId);
    if (!roomSelect || !prop) {
      return;
    }
    roomSelect.innerHTML = prop.rooms
      .map(function (room) {
        var shortLabel = room.name.replace(/^Kamar\s+/i, "");
        return (
          '<option value="' + escapeHtml(room.id) + '">' +
          escapeHtml(shortLabel) + " — " + escapeHtml(room.priceFormatted) +
          "</option>"
        );
      })
      .join("");
  }

  function setupBookingForm() {
    var form = document.getElementById("booking-form");
    var unitSelect = document.getElementById("booking-unit");
    var roomSelect = document.getElementById("booking-room");
    var nameInput = document.getElementById("booking-name");
    var purposeSelect = document.getElementById("booking-purpose");
    var dateInput = document.getElementById("booking-date");
    var noteInput = document.getElementById("booking-note");
    var errorEl = document.getElementById("form-error");
    var successEl = document.getElementById("booking-success");
    var fallbackLink = document.getElementById("booking-wa-fallback");

    if (!form || !unitSelect || !roomSelect) {
      return;
    }

    populateUnitSelect();

    if (dateInput) {
      var now = new Date();
      var yyyy = now.getFullYear();
      var mm = String(now.getMonth() + 1);
      var dd = String(now.getDate());
      if (mm.length < 2) {
        mm = "0" + mm;
      }
      if (dd.length < 2) {
        dd = "0" + dd;
      }
      dateInput.setAttribute("min", yyyy + "-" + mm + "-" + dd);
    }

    unitSelect.addEventListener("change", function () {
      populateRoomSelect(this.value);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = String(nameInput.value || "").trim();
      var prop = findPropertyById(unitSelect.value);
      var room = null;
      var i;

      if (prop) {
        for (i = 0; i < prop.rooms.length; i += 1) {
          if (prop.rooms[i].id === roomSelect.value) {
            room = prop.rooms[i];
            break;
          }
        }
      }

      if (!name) {
        errorEl.textContent = "Mohon isi nama lengkap terlebih dahulu agar pesan lebih mudah dikenali.";
        errorEl.hidden = false;
        nameInput.focus();
        return;
      }

      if (!prop || !room) {
        errorEl.textContent = "Silakan pilih unit kost dan tipe kamar yang tersedia.";
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;

      var lines = [
        "Halo " + data.brand.managerName + ",",
        "Perkenalkan, saya " + name + ". Saya ingin menghubungi terkait Kost Batio Purwokerto:",
        "",
        "• Keperluan: " + purposeSelect.value,
        "• Unit Kost: " + prop.name + " (" + prop.alias + " - " + prop.genderLabel + ")",
        "• Tipe Kamar: " + room.name + " (" + room.priceFormatted + room.period + ")"
      ];

      if (dateInput.value) {
        lines.push("• Rencana Tanggal: " + formatDateIndo(dateInput.value));
      }

      var note = String(noteInput.value || "").trim();
      if (note) {
        lines.push("• Catatan: " + note);
      }

      lines.push("");
      lines.push("Mohon informasi ketersediaan kamarnya ya. Terima kasih!");

      var waUrl = buildWhatsAppUrl(lines.join("\n"));
      if (fallbackLink) {
        fallbackLink.setAttribute("href", waUrl);
      }
      if (successEl) {
        successEl.hidden = false;
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* -----------------------------------------------------------------------
     HEADER SCROLL & MOBILE DRAWER
     ----------------------------------------------------------------------- */
  function openDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    var btn = document.getElementById("mobile-menu-btn");
    if (!drawer || !backdrop) {
      return;
    }
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    if (btn) {
      btn.setAttribute("aria-expanded", "true");
    }
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    var btn = document.getElementById("mobile-menu-btn");
    if (!drawer || !backdrop) {
      return;
    }
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
    }
    var modal = document.getElementById("kost-modal");
    if (!modal || modal.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  function setupNavigation() {
    var header = document.getElementById("site-header");
    var openBtn = document.getElementById("mobile-menu-btn");
    var closeBtn = document.getElementById("drawer-close-btn");
    var backdrop = document.getElementById("drawer-backdrop");
    var drawerLinks = document.querySelectorAll(".drawer-nav a");
    var i;

    window.addEventListener("scroll", function () {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    }, { passive: true });

    if (openBtn) {
      openBtn.addEventListener("click", openDrawer);
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeDrawer);
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }
    for (i = 0; i < drawerLinks.length; i += 1) {
      drawerLinks[i].addEventListener("click", closeDrawer);
    }
  }

  /* -----------------------------------------------------------------------
     SCROLL REVEAL ANIMATION
     ----------------------------------------------------------------------- */
  function setupScrollReveal() {
    var elements = document.querySelectorAll(".reveal");
    if (!elements.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      var k;
      for (k = 0; k < elements.length; k += 1) {
        elements[k].classList.add("is-visible");
      }
      return;
    }

    document.documentElement.classList.add("js-ready");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    var i;
    for (i = 0; i < elements.length; i += 1) {
      observer.observe(elements[i]);
    }
  }

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */
  function init() {
    hydrateBrandInfo();
    renderProperties();
    setupFilters();
    renderComparisonTable();
    renderFacilities();
    renderGallery();
    renderNearbyPlaces();
    renderTestimonials();
    renderFaqs();
    renderFooterUnits();
    setupModalEvents();
    setupLightbox();
    setupBookingForm();
    setupNavigation();
    setupScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
