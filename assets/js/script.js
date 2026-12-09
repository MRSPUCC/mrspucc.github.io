// Update the application form URL when the membership application changes.
var LINKS = { apply: "https://forms.gle/FP6tDmHJ7WNzrx3w8" };
var applicationUrl = typeof LINKS.apply === "string" ? LINKS.apply.trim() : "";
Object.keys(LINKS).forEach(function (k) {
  var el = document.getElementById(k);
  var url = typeof LINKS[k] === "string" ? LINKS[k].trim() : "";
  if (el && url) {
    el.href = url; el.target = "_blank"; el.rel = "noopener noreferrer";
    el.removeAttribute("aria-disabled");
    el.removeAttribute("tabindex");
  } else if (el) {
    el.addEventListener("click", function (event) { event.preventDefault(); });
  }
});
var applicationOpen = Boolean(applicationUrl);
var membershipStatusHeading = document.getElementById("membership-status-heading");
var membershipStatusMessage = document.getElementById("membership-status-message");
var membershipHomeStatusMessage = document.getElementById("membership-home-status-message");
var homeJoinCta = document.getElementById("home-join-cta");
var applicationLabel = document.getElementById("apply-label");
if (membershipStatusHeading) {
  membershipStatusHeading.textContent = applicationOpen ? "Applications are open" : "Applications are currently closed";
}
if (membershipStatusMessage) {
  membershipStatusMessage.textContent = applicationOpen
    ? "Eligible students enrolled in the UCC College of Engineering " +
      "at the Bagong Silang Campus can apply using the form below."
    : "We are not accepting membership applications right now. Please check back here for updates.";
}
if (membershipHomeStatusMessage) {
  membershipHomeStatusMessage.textContent = applicationOpen
    ? "Membership applications are open."
    : "Membership applications are currently closed.";
}
if (homeJoinCta) homeJoinCta.textContent = applicationOpen ? "Apply to join" : "Membership information";
if (applicationLabel) applicationLabel.textContent = applicationOpen ? "Apply now" : "Applications closed";
var HOME_TITLE = document.title;
var ROUTE_PATHS = {
  home: "/",
  projects: "/projects",
  team: "/team",
  events: "/calendar",
  store: "/store",
  roadmap: "/roadmap",
  join: "/join"
};
function routeNameForPath(pathname) {
  var path = pathname.replace(/\/+$/, "") || "/";
  return Object.keys(ROUTE_PATHS).find(function (name) { return ROUTE_PATHS[name] === path; }) || null;
}
function routeNameForHash(hash) {
  var name = hash.slice(1);
  if (name === "merchandise") name = "store";
  return Object.prototype.hasOwnProperty.call(ROUTE_PATHS, name) ? name : null;
}

document.addEventListener("click", function (event) {
  if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  var link = event.target.closest("a");
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
  var url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return;
  var hashRoute = url.hash ? routeNameForHash(url.hash) : null;
  if (url.hash && !hashRoute) return;
  var route = routeNameForPath(url.pathname) || hashRoute;
  if (!route) return;

  event.preventDefault();
  var nextUrl = ROUTE_PATHS[route] + (url.search || location.search);
  if (location.pathname !== ROUTE_PATHS[route] || location.search !== (url.search || location.search) ||
      location.hash) history.pushState(null, "", nextUrl);
  routeView();
});
var nav = document.getElementById("site-nav");
var toggle = document.querySelector(".nav-toggle");
var firstRoute = true;

function setMenu(open) {
  if (open) {
    nav.classList.remove("closing");
    nav.classList.add("open");
  } else if (nav.classList.contains("open")) {
    nav.classList.remove("open");
    nav.classList.add("closing");
    window.setTimeout(function () { nav.classList.remove("closing"); }, 430);
  }
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
var roadmapCompactLayout = window.matchMedia("(max-width: 860px)");

// Add one-off organization events as { date: "YYYY-MM-DD", title, time, location, description }.
var EVENTS = [];
var eventCalendarMonth = new Date();
eventCalendarMonth.setDate(1);
var publicHolidaysByYear = {};
var publicHolidayRequests = {};
var publicHolidayErrors = {};
var holidayOverrides = {};
var holidayOverridesLoaded = false;
var holidayOverridesRequest = null;
var holidayOverridesError = null;

function getEventDate(dateString) {
  var parts = dateString.split("-").map(Number);
  if (parts.length !== 3 || parts.some(function (part) { return !Number.isFinite(part); })) return null;
  var date = new Date(parts[0], parts[1] - 1, parts[2]);
  if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return null;
  return date;
}

function validateHolidayOverrides(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Holiday overrides must be an object keyed by year.");
  }
  Object.keys(data).forEach(function (year) {
    var dates = data[year];
    if (!/^\d{4}$/.test(year) || !dates || typeof dates !== "object" || Array.isArray(dates)) {
      throw new Error("Invalid holiday override year: " + year);
    }
    Object.keys(dates).forEach(function (dateString) {
      var date = getEventDate(dateString);
      if (!date || date.getFullYear() !== Number(year) || !Array.isArray(dates[dateString])) {
        throw new Error("Invalid holiday override date: " + dateString);
      }
      dates[dateString].forEach(function (holiday) {
        if (!holiday || typeof holiday.title !== "string" || !holiday.title.trim()) {
          throw new Error("Invalid holiday override for " + dateString);
        }
      });
    });
  });
  return data;
}

function loadHolidayOverrides() {
  if (holidayOverridesRequest) return;
  holidayOverridesRequest = fetch("/assets/data/holiday-overrides.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Holiday overrides returned HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      holidayOverrides = validateHolidayOverrides(data);
      holidayOverridesLoaded = true;
    })
    .catch(function (error) {
      holidayOverridesError = error;
      console.error("Could not load Philippine holiday overrides.", error);
    })
    .then(function () {
      if (eventCalendarMonth) renderEventsCalendar();
    });
}

function normalizePublicHolidays(data, year) {
  if (!Array.isArray(data)) throw new Error("Holiday API response was not a list.");
  return data.filter(function (holiday) {
    if (!holiday || typeof holiday.date !== "string" || typeof holiday.name !== "string") {
      throw new Error("Holiday API returned an invalid holiday record.");
    }
    var date = getEventDate(holiday.date);
    if (!date || date.getFullYear() !== year) {
      throw new Error("Holiday API returned an invalid date for " + year + ".");
    }
    return holiday.countryCode === "PH" && holiday.global === true &&
      Array.isArray(holiday.types) && holiday.types.indexOf("Public") !== -1;
  }).map(function (holiday) {
    return {
      date: holiday.date,
      title: holiday.name,
      description: "Public holiday nationwide."
    };
  });
}

function loadPublicHolidays(year) {
  if (Object.prototype.hasOwnProperty.call(publicHolidaysByYear, year) ||
      publicHolidayRequests[year] || publicHolidayErrors[year]) return;

  publicHolidayRequests[year] = fetch("https://date.nager.at/api/v3/PublicHolidays/" + year + "/PH")
    .then(function (response) {
      if (!response.ok) throw new Error("Holiday API returned HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      publicHolidaysByYear[year] = normalizePublicHolidays(data, year);
      delete publicHolidayErrors[year];
    })
    .catch(function (error) {
      publicHolidayErrors[year] = error;
      console.error("Could not load Philippine public holidays for " + year + ".", error);
    })
    .then(function () {
      delete publicHolidayRequests[year];
      if (eventCalendarMonth.getFullYear() === year) renderEventsCalendar();
    });
}

function getPublicHolidaysForYear(year) {
  var holidays = (publicHolidaysByYear[year] || []).slice();
  var overrides = holidayOverrides[String(year)] || {};
  Object.keys(overrides).forEach(function (dateString) {
    holidays = holidays.filter(function (holiday) { return holiday.date !== dateString; });
    overrides[dateString].forEach(function (holiday) {
      holidays.push({
        date: dateString,
        title: holiday.title,
        description: holiday.description || "Public holiday nationwide."
      });
    });
  });
  return holidays;
}

function updateHolidayDataStatus(year) {
  var status = document.getElementById("holiday-data-status");
  if (!status) return;
  if (publicHolidayErrors[year]) {
    status.textContent = "Could not load Philippine public holidays. Organization events remain available.";
  } else if (publicHolidayRequests[year] ||
      (!holidayOverridesLoaded && !holidayOverridesError)) {
    status.textContent = "Loading Philippine public holidays...";
  } else if (holidayOverridesError) {
    status.textContent = "Public holidays loaded, but local official-holiday updates could not be loaded.";
  } else {
    status.textContent = "Public holidays loaded for " + year + ".";
  }
}

function syncEventsMonthListHeight() {
  var calendarCard = document.querySelector(".events-calendar-card");
  var monthList = document.querySelector(".events-month-list");
  if (!calendarCard || !monthList) return;
  if (window.matchMedia("(max-width: 860px)").matches) {
    monthList.classList.add("is-compact");
    monthList.style.removeProperty("max-height");
    monthList.style.removeProperty("overflow-y");
    monthList.removeAttribute("tabindex");
    return;
  }
  monthList.classList.remove("is-compact");
  var calendarHeight = calendarCard.getBoundingClientRect().height;
  if (!calendarHeight) return;
  monthList.style.maxHeight = calendarHeight + "px";
  monthList.style.overflowY = "auto";
  if (monthList.scrollHeight > monthList.clientHeight) monthList.setAttribute("tabindex", "0");
  else monthList.removeAttribute("tabindex");
}

function renderEventsCalendar() {
  var monthLabel = document.getElementById("events-calendar-month");
  if (!monthLabel) return;

  var year = eventCalendarMonth.getFullYear();
  var month = eventCalendarMonth.getMonth();
  monthLabel.textContent = eventCalendarMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  var daysContainer = document.getElementById("events-calendar-days");
  var firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var weekCount = Math.ceil((firstDayOffset + daysInMonth) / 7);
  var monthEvents = EVENTS.filter(function (event) {
    var date = getEventDate(event.date);
    return date && date.getFullYear() === year && date.getMonth() === month;
  }).concat(getPublicHolidaysForYear(year).filter(function (event) {
    var date = getEventDate(event.date);
    return date && date.getMonth() === month;
  }));
  daysContainer.textContent = "";

  for (var week = 0; week < weekCount; week += 1) {
    var row = document.createElement("tr");
    for (var weekday = 0; weekday < 7; weekday += 1) {
      var dayNumber = week * 7 + weekday - firstDayOffset + 1;
      var cell = document.createElement("td");
      if (dayNumber < 1 || dayNumber > daysInMonth) {
        cell.className = "is-outside-month";
      } else {
        var date = new Date(year, month, dayNumber);
        var dateString = [year, String(month + 1).padStart(2, "0"), String(dayNumber).padStart(2, "0")].join("-");
        var dateEvents = monthEvents.filter(function (event) { return event.date === dateString; });
        var dateWrap = document.createElement("div");
        var time = document.createElement("time");
        var dots = document.createElement("span");
        dateWrap.className = "events-calendar-date";
        if (date.toDateString() === new Date().toDateString()) dateWrap.classList.add("is-today");
        time.dateTime = dateString;
        time.textContent = String(dayNumber);
        dots.className = "events-calendar-dots";
        dots.setAttribute("aria-hidden", "true");
        dateEvents.slice(0, 3).forEach(function () {
          dots.appendChild(document.createElement("span"));
        });
        dateWrap.appendChild(time);
        dateWrap.appendChild(dots);
        cell.appendChild(dateWrap);
      }
      row.appendChild(cell);
    }
    daysContainer.appendChild(row);
  }

  var items = document.getElementById("events-month-items");
  var monthList = document.querySelector(".events-month-list");
  var moreToggle = document.getElementById("events-more-toggle");
  items.textContent = "";
  monthList.classList.remove("is-expanded");
  if (monthEvents.length > 3) {
    var moreCount = monthEvents.length - 3;
    moreToggle.hidden = false;
    moreToggle.setAttribute("aria-expanded", "false");
    moreToggle.setAttribute("data-more-count", String(moreCount));
    moreToggle.textContent = "Show " + moreCount + " more " + (moreCount === 1 ? "event" : "events");
  } else {
    moreToggle.hidden = true;
    moreToggle.removeAttribute("data-more-count");
  }
  monthEvents.sort(function (a, b) { return a.date.localeCompare(b.date); });
  if (!monthEvents.length) {
    var empty = document.createElement("p");
    empty.className = "events-empty";
    empty.textContent = "No events scheduled this month yet. Check back for updates.";
    items.appendChild(empty);
  } else {
    var list = document.createElement("div");
    list.className = "event-list";
    monthEvents.forEach(function (event) {
      var date = getEventDate(event.date);
      var article = document.createElement("article");
      var time = document.createElement("time");
      var title = document.createElement("h4");
      article.className = "event-item";
      time.dateTime = event.date;
      time.textContent = date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) +
        (event.time ? " · " + event.time : "");
      title.textContent = event.title;
      article.appendChild(time);
      article.appendChild(title);
      if (event.description) {
        var description = document.createElement("p");
        description.textContent = event.description;
        article.appendChild(description);
      }
      if (event.location) {
        var location = document.createElement("p");
        location.className = "event-item-location";
        location.textContent = event.location;
        article.appendChild(location);
      }
      list.appendChild(article);
    });
    items.appendChild(list);
  }

  updateHolidayDataStatus(year);
  syncEventsMonthListHeight();
  loadHolidayOverrides();
  loadPublicHolidays(year);
}

function initializeEventsCalendar() {
  var previousButton = document.getElementById("events-previous-month");
  if (!previousButton) return;
  var monthList = document.querySelector(".events-month-list");
  var moreToggle = document.getElementById("events-more-toggle");
  moreToggle.addEventListener("click", function () {
    var expanded = monthList.classList.toggle("is-expanded");
    moreToggle.setAttribute("aria-expanded", String(expanded));
    moreToggle.textContent = expanded
      ? "Show fewer events"
      : "Show " + moreToggle.getAttribute("data-more-count") + " more " +
        (moreToggle.getAttribute("data-more-count") === "1" ? "event" : "events");
  });
  previousButton.addEventListener("click", function () {
    eventCalendarMonth.setMonth(eventCalendarMonth.getMonth() - 1);
    renderEventsCalendar();
  });
  document.getElementById("events-next-month").addEventListener("click", function () {
    eventCalendarMonth.setMonth(eventCalendarMonth.getMonth() + 1);
    renderEventsCalendar();
  });
  window.addEventListener("resize", syncEventsMonthListHeight);
  renderEventsCalendar();
}

document.querySelectorAll(".faq-list details").forEach(function (detail) {
  var answer = detail.querySelector("p");
  var summary = detail.querySelector("summary");

  detail.addEventListener("toggle", function () {
    if (!detail.open || reduceMotion.matches) return;
    answer.animate(
      [{ opacity: 0, transform: "translateY(-18px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 420, easing: "cubic-bezier(.22,.78,.24,1)", fill: "backwards" }
    );
  });

  summary.addEventListener("click", function (event) {
    if (!detail.open || reduceMotion.matches) return;
    event.preventDefault();
    var closing = answer.animate(
      [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-18px)" }],
      { duration: 260, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
    );
    closing.onfinish = function () {
      detail.open = false;
      closing.cancel();
    };
  });
});

var ROADMAP_PROGRESS_KEY = "mrsp_roadmap_progress";
var ROADMAP_QUIZ_PROGRESS_KEY = "mrsp_roadmap_quiz_progress";
var ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES;
if (!Array.isArray(ROADMAP_COURSES) || ROADMAP_COURSES.length === 0) {
  throw new Error("Roadmap course data failed to load.");
}
var roadmapProgress = {};
var roadmapQuizProgress = {};
var roadmapViewMode = "grid";
var roadmapSelectedLevel = "all";
var roadmapActiveCourseId = null;
var roadmapActiveLessonId = null;
var roadmapExpandedModules = {};
var roadmapActiveModuleId = null;
var roadmapCompletionObserver = null;
var roadmapCompletionTimers = {};
var roadmapCompletionScrollHandler = null;

function roadmapEscape(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}

function roadmapLessons(course) {
  return course.modules.reduce(function (lessons, module) {
    return lessons.concat(module.lessons.map(function (lesson) {
      return {
        id: lesson.id,
        code: lesson.code,
        title: lesson.title,
        summary: lesson.summary,
        tip: lesson.tip,
        type: lesson.type,
        visualHtml: lesson.visualHtml,
        quiz: lesson.quiz,
        codeSnippet: lesson.codeSnippet,
        moduleId: module.id,
        moduleTitle: module.title
      };
    }));
  }, []);
}

function roadmapCourseStats(course) {
  var lessons = roadmapLessons(course);
  var completed = lessons.filter(function (lesson) {
    return roadmapProgress[lesson.id] === true;
  }).length;
  return {
    total: lessons.length,
    completed: completed,
    percent: lessons.length ? Math.round(completed / lessons.length * 100) : 0
  };
}

function roadmapQuizQuestionPassed(lessonId, questionIndex) {
  return !!roadmapQuizProgress[lessonId] &&
    roadmapQuizProgress[lessonId][questionIndex] === true;
}

function roadmapQuizPassed(lesson) {
  return !lesson.quiz || !lesson.quiz.length ||
    lesson.quiz.every(function (_, questionIndex) {
      return roadmapQuizQuestionPassed(lesson.id, questionIndex);
    });
}

function roadmapLessonType(lesson) {
  if (lesson.quiz && lesson.quiz.length) return "quiz";
  if (lesson.type === "activity") return "activity";
  return "lecture";
}

function roadmapOverallStats() {
  return ROADMAP_COURSES.reduce(function (stats, course) {
    var courseStats = roadmapCourseStats(course);
    stats.total += courseStats.total;
    stats.completed += courseStats.completed;
    return stats;
  }, { total: 0, completed: 0 });
}

function loadRoadmapProgress() {
  try {
    var stored = JSON.parse(window.localStorage.getItem(ROADMAP_PROGRESS_KEY) || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) {
      Object.keys(stored).forEach(function (lessonId) {
        if (stored[lessonId] === true) roadmapProgress[lessonId] = true;
      });
    }

    var storedQuizProgress = JSON.parse(
      window.localStorage.getItem(ROADMAP_QUIZ_PROGRESS_KEY) || "{}"
    );
    if (storedQuizProgress && typeof storedQuizProgress === "object" &&
        !Array.isArray(storedQuizProgress)) {
      Object.keys(storedQuizProgress).forEach(function (lessonId) {
        if (Array.isArray(storedQuizProgress[lessonId])) {
          roadmapQuizProgress[lessonId] = storedQuizProgress[lessonId].map(function (passed) {
            return passed === true;
          });
        }
      });
    }
  } catch (error) {
    document.getElementById("roadmap-status").textContent =
      "Progress could not be loaded from this browser.";
  }

  var progressChanged = false;
  ROADMAP_COURSES.forEach(function (course) {
    course.modules.forEach(function (module) {
      module.lessons.forEach(function (lesson) {
        if (!lesson.quiz || !lesson.quiz.length) return;
        if (roadmapQuizPassed(lesson) && roadmapProgress[lesson.id] !== true) {
          roadmapProgress[lesson.id] = true;
          progressChanged = true;
        } else if (!roadmapQuizPassed(lesson) && roadmapProgress[lesson.id] === true) {
          delete roadmapProgress[lesson.id];
          progressChanged = true;
        }
      });
    });
  });
  if (progressChanged) saveRoadmapProgress();
}

function saveRoadmapProgress() {
  try {
    window.localStorage.setItem(ROADMAP_PROGRESS_KEY, JSON.stringify(roadmapProgress));
    document.getElementById("roadmap-status").textContent = "Progress saved on this browser.";
  } catch (error) {
    document.getElementById("roadmap-status").textContent =
      "Progress changed, but could not be saved in this browser.";
  }
}

function saveRoadmapQuizProgress() {
  try {
    window.localStorage.setItem(ROADMAP_QUIZ_PROGRESS_KEY, JSON.stringify(roadmapQuizProgress));
    document.getElementById("roadmap-status").textContent = "Quiz progress saved on this browser.";
  } catch (error) {
    document.getElementById("roadmap-status").textContent =
      "Quiz progress changed, but could not be saved in this browser.";
  }
}

function renderRoadmapCatalog() {
  var search = document.getElementById("roadmap-search").value.trim().toLowerCase();
  var container = document.getElementById("roadmap-courses");
  var emptyState = document.getElementById("roadmap-empty-state");
  var filteredCourses = ROADMAP_COURSES.filter(function (course) {
    var searchable = (course.title + " " + course.description).toLowerCase();
    return (!search || searchable.indexOf(search) !== -1) &&
      (roadmapSelectedLevel === "all" || course.level === roadmapSelectedLevel);
  });
  var overall = roadmapOverallStats();

  document.getElementById("roadmap-overall-stats").textContent =
    overall.completed + " / " + overall.total + " lessons completed";
  container.classList.toggle("roadmap-list", roadmapViewMode === "list");
  document.getElementById("roadmap-grid-button").setAttribute(
    "aria-pressed", String(roadmapViewMode === "grid")
  );
  document.getElementById("roadmap-list-button").setAttribute(
    "aria-pressed", String(roadmapViewMode === "list")
  );
  document.querySelectorAll("[data-roadmap-level]").forEach(function (button) {
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("data-roadmap-level") === roadmapSelectedLevel)
    );
  });
  emptyState.hidden = filteredCourses.length > 0;

  container.innerHTML = filteredCourses.map(function (course) {
    var stats = roadmapCourseStats(course);
    var theme = course.level === "Intermediate" ? "roadmap-banner-dark" : "roadmap-banner-gold";
    return [
      '<button class="roadmap-course-card" type="button" data-open-course="',
      roadmapEscape(course.id),
      '" aria-label="Open ',
      roadmapEscape(course.title),
      ', ',
      stats.total,
      ' lessons">',
      '<span class="roadmap-card-banner ',
      theme,
      '"><span class="roadmap-card-badges"><span class="roadmap-badge">',
      roadmapEscape(course.level),
      '</span><span class="roadmap-badge roadmap-version">',
      roadmapEscape(course.version),
      '</span></span><span class="roadmap-card-brand">MRSP-UCC Learning</span><span class="roadmap-card-symbol" aria-hidden="true">',
      roadmapEscape(course.symbol),
      '</span></span>',
      '<span class="roadmap-card-body"><span class="roadmap-card-kind">Course <span aria-hidden="true">·</span> Self-paced</span>',
      '<span class="roadmap-card-title">',
      roadmapEscape(course.title),
      '</span><span class="roadmap-card-description">',
      roadmapEscape(course.description),
      '</span><span class="roadmap-card-progress"><span>',
      stats.completed,
      "/",
      stats.total,
      ' lessons</span><span>',
      stats.percent,
      '%</span></span><span class="roadmap-progress-track"><span style="width:',
      stats.percent,
      '%"></span></span></span></button>'
    ].join("");
  }).join("");

  container.querySelectorAll("[data-open-course]").forEach(function (card) {
    card.addEventListener("click", function () {
      openRoadmapCourse(card.getAttribute("data-open-course"));
    });
  });
}

var roadmapCourseEntryCleanup = null;

function openRoadmapCourse(courseId) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === courseId; });
  if (!course) return;

  var firstModule = course.modules[0];
  roadmapActiveCourseId = course.id;
  roadmapActiveModuleId = firstModule ? firstModule.id : null;
  roadmapActiveLessonId = firstModule && firstModule.lessons.length ? firstModule.lessons[0].id : null;
  roadmapExpandedModules = {};
  if (firstModule) roadmapExpandedModules[firstModule.id] = true;

  document.getElementById("roadmap-catalog-view").hidden = true;
  document.getElementById("v-roadmap").classList.add("course-open");
  var courseView = document.getElementById("roadmap-course-view");
  courseView.hidden = false;
  document.getElementById("roadmap-outline-search").value = "";
  setRoadmapTab("outline");
  setRoadmapSidebarExpanded(!roadmapCompactLayout.matches);
  renderRoadmapCourse();
  startRoadmapCourseEntrance(courseView);
  window.scrollTo(0, 0);
  document.getElementById("roadmap-course-title").focus();
}

function startRoadmapCourseEntrance(courseView) {
  if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
  courseView.classList.remove("is-entering");

  var candidates = Array.prototype.slice.call(
    courseView.querySelectorAll(".roadmap-module, .roadmap-lesson-row, .roadmap-reading-inner")
  );
  var targets = candidates.filter(function (element) {
    return element.getClientRects().length > 0;
  });
  if (reduceMotion.matches || targets.length === 0) return;

  targets.forEach(function (element, index) {
    element.style.setProperty("--roadmap-entry-delay", index * 35 + "ms");
  });

  var remaining = targets.length;
  function onAnimationEnd(event) {
    if (event.target !== event.currentTarget ||
        event.animationName !== "roadmap-course-item-enter") return;
    event.currentTarget.removeEventListener("animationend", onAnimationEnd);
    event.currentTarget.removeEventListener("animationcancel", onAnimationCancel);
    event.currentTarget.style.removeProperty("--roadmap-entry-delay");
    remaining -= 1;
    if (remaining === 0) {
      courseView.classList.remove("is-entering");
      roadmapCourseEntryCleanup = null;
    }
  }
  function onAnimationCancel(event) {
    if (event.target === event.currentTarget && roadmapCourseEntryCleanup) {
      roadmapCourseEntryCleanup();
    }
  }
  roadmapCourseEntryCleanup = function () {
    courseView.classList.remove("is-entering");
    targets.forEach(function (element) {
      element.removeEventListener("animationend", onAnimationEnd);
      element.removeEventListener("animationcancel", onAnimationCancel);
      element.style.removeProperty("--roadmap-entry-delay");
    });
    roadmapCourseEntryCleanup = null;
  };
  targets.forEach(function (element) {
    element.addEventListener("animationend", onAnimationEnd);
    element.addEventListener("animationcancel", onAnimationCancel);
  });
  void courseView.offsetWidth;
  courseView.classList.add("is-entering");
}

function setRoadmapSidebarExpanded(expanded) {
  var button = document.getElementById("roadmap-sidebar-toggle");
  var sidebar = document.getElementById("roadmap-sidebar");
  button.setAttribute("aria-expanded", String(expanded));
  document.getElementById("roadmap-sidebar-toggle-label").textContent =
    expanded ? "Hide outline" : "Show outline";
  if (!expanded && sidebar.contains(document.activeElement)) button.focus({ preventScroll: true });
  sidebar.hidden = !expanded;
  sidebar.parentElement.classList.toggle("is-sidebar-collapsed", !expanded);
  document.getElementById("roadmap-reading-pane").inert = expanded && roadmapCompactLayout.matches;
}

function syncRoadmapSidebarLayout() {
  if (roadmapActiveCourseId) setRoadmapSidebarExpanded(!roadmapCompactLayout.matches);
}

function closeRoadmapCourse() {
  if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
  clearRoadmapCompletionTracking();
  roadmapActiveCourseId = null;
  roadmapActiveModuleId = null;
  roadmapActiveLessonId = null;
  document.getElementById("v-roadmap").classList.remove("course-open");
  document.getElementById("roadmap-course-view").hidden = true;
  document.getElementById("roadmap-catalog-view").hidden = false;
  renderRoadmapCatalog();
  window.scrollTo(0, 0);
  document.getElementById("roadmap-search").focus({ preventScroll: true });
}

function setRoadmapTab(tab) {
  var outlineSelected = tab === "outline";
  document.getElementById("roadmap-outline-tab").setAttribute("aria-pressed", String(outlineSelected));
  document.getElementById("roadmap-resources-tab").setAttribute("aria-pressed", String(!outlineSelected));
  document.getElementById("roadmap-outline-panel").hidden = !outlineSelected;
  document.getElementById("roadmap-resources-panel").hidden = outlineSelected;
}

function renderRoadmapCourse() {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;

  document.getElementById("roadmap-course-title").textContent = course.title;
  document.getElementById("roadmap-course-level").textContent = course.level;
  document.getElementById("roadmap-course-version").textContent = course.version;
  document.getElementById("roadmap-resources").innerHTML = course.resources.map(function (resource) {
    var label = roadmapEscape(resource.label);
    var type = roadmapEscape(resource.type);
    if (resource.url) {
      return '<a class="roadmap-resource" href="' + roadmapEscape(resource.url) +
        '" target="_blank" rel="noopener noreferrer"><span>' + label +
        '</span><span class="roadmap-resource-type">' + type + " ↗</span></a>";
    }
    if (resource.jumpLessonId) {
      return '<button class="roadmap-resource" type="button" data-jump-lesson="' +
        roadmapEscape(resource.jumpLessonId) + '"><span>' + label +
        '</span><span class="roadmap-resource-type">Open ' + type + " →</span></button>";
    }
    return '<div class="roadmap-resource"><span>' + label +
      '</span><span class="roadmap-resource-type">' + type + "</span></div>";
  }).join("");
  renderRoadmapModule(course);
  renderRoadmapOutline(course);
}

function renderRoadmapOutline(course) {
  var outlineSearch = document.getElementById("roadmap-outline-search").value.trim().toLowerCase();
  var modulesContainer = document.getElementById("roadmap-modules");
  modulesContainer.innerHTML = course.modules.map(function (module) {
    var matchingLessons = module.lessons.filter(function (lesson) {
      return !outlineSearch ||
        (lesson.code + " " + lesson.title).toLowerCase().indexOf(outlineSearch) !== -1;
    });
    if (outlineSearch && matchingLessons.length === 0) return "";

    var expanded = outlineSearch || !!roadmapExpandedModules[module.id];
    return [
      '<section class="roadmap-module" data-roadmap-module="',
      roadmapEscape(module.id),
      '"><h3><button class="roadmap-module-toggle" type="button" data-toggle-module="',
      roadmapEscape(module.id),
      '" aria-expanded="',
      String(!!expanded),
      '"><span>',
      roadmapEscape(module.title),
      '</span><span class="roadmap-module-percent"></span></button></h3><div class="roadmap-module-progress"><span></span></div><div class="roadmap-module-lessons"',
      expanded ? "" : " hidden",
      ">",
      matchingLessons.map(function (lesson) {
        var selected = lesson.id === roadmapActiveLessonId;
        var completed = roadmapProgress[lesson.id] === true;
        return [
          '<div class="roadmap-lesson-row',
          selected ? " is-active" : "",
          '" data-lesson-row="',
          roadmapEscape(lesson.id),
          '"><button class="roadmap-lesson-select" type="button" data-select-lesson="',
          roadmapEscape(lesson.id),
          '" aria-current="',
          String(!!selected),
          '" aria-label="',
          roadmapEscape("Lesson " + lesson.code + ": " + lesson.title +
            (completed ? ", completed" : "")),
          '"><span class="roadmap-lesson-code">',
          roadmapEscape(lesson.code),
          '</span><span>',
          roadmapEscape(lesson.title),
          '</span></button><span class="roadmap-lesson-check',
          completed ? " is-complete" : "",
          '" aria-hidden="true">',
          completed ? "✓" : "",
          "</span></div>"
        ].join("");
      }).join(""),
      "</div></section>"
    ].join("");
  }).join("");
  renderRoadmapCourseProgress(course);
}

function renderRoadmapCourseProgress(course) {
  var stats = roadmapCourseStats(course);
  document.getElementById("roadmap-course-progress-label").textContent =
    stats.percent + "% (" + stats.completed + "/" + stats.total + ")";
  document.getElementById("roadmap-course-progress-bar").style.width = stats.percent + "%";
  var lessons = roadmapLessons(course);
  var finalLesson = lessons[lessons.length - 1];
  document.querySelectorAll("#roadmap-module-content [data-continue-lesson]").forEach(function (button) {
    var lesson = lessons.find(function (item) {
      return item.id === button.getAttribute("data-continue-lesson");
    });
    if (!lesson) return;
    button.textContent = roadmapProgress[lesson.id] === true
      ? finalLesson && lesson.id === finalLesson.id ? "Finish Course" : "Continue to next lesson"
      : finalLesson && lesson.id === finalLesson.id
        ? "Mark complete & finish course"
        : "Mark complete & continue";
  });
  document.querySelectorAll("#roadmap-module-content [data-quiz-gate]").forEach(function (gate) {
    var lesson = lessons.find(function (item) {
      return item.id === gate.getAttribute("data-quiz-gate");
    });
    if (lesson) gate.hidden = roadmapQuizPassed(lesson);
  });
  document.querySelectorAll("#roadmap-module-content [data-activity-gate]").forEach(function (gate) {
    gate.hidden = roadmapProgress[gate.getAttribute("data-activity-gate")] === true;
  });
  document.querySelectorAll("#roadmap-module-content [data-roadmap-complete-chip]").forEach(function (chip) {
    var lesson = lessons.find(function (item) {
      return item.id === chip.getAttribute("data-roadmap-complete-chip");
    });
    if (lesson) chip.hidden = roadmapProgress[lesson.id] !== true;
  });

  course.modules.forEach(function (module) {
    var moduleElement = Array.prototype.find.call(
      document.querySelectorAll("#roadmap-modules .roadmap-module"),
      function (element) { return element.getAttribute("data-roadmap-module") === module.id; }
    );
    if (!moduleElement) return;

    var completedCount = module.lessons.filter(function (lesson) {
      return roadmapProgress[lesson.id] === true;
    }).length;
    var modulePercent = module.lessons.length
      ? Math.round(completedCount / module.lessons.length * 100)
      : 0;
    moduleElement.querySelector(".roadmap-module-percent").textContent = modulePercent + "%";
    moduleElement.querySelector(".roadmap-module-progress > span").style.width = modulePercent + "%";
    moduleElement.querySelectorAll("[data-lesson-row]").forEach(function (row) {
      var lessonId = row.getAttribute("data-lesson-row");
      var completed = roadmapProgress[lessonId] === true;
      var lesson = module.lessons.find(function (item) { return item.id === lessonId; });
      var indicator = row.querySelector(".roadmap-lesson-check");
      var selectButton = row.querySelector("[data-select-lesson]");
      indicator.classList.toggle("is-complete", completed);
      indicator.textContent = completed ? "✓" : "";
      selectButton.setAttribute(
        "aria-label",
        "Lesson " + lesson.code + ": " + lesson.title + (completed ? ", completed" : "")
      );
    });
  });
}

function renderRoadmapComponent(component) {
  var name = roadmapEscape(component.name);
  var rows = component.pins.map(function (pin) {
    return '<tr><th scope="row">' + roadmapEscape(pin[0]) + '</th><td>' +
      roadmapEscape(pin[1]) + '</td><td>' + roadmapEscape(pin[2]) + '</td></tr>';
  }).join("");
  return '<section class="roadmap-component">' +
    '<div class="roadmap-component-intro"><img src="/assets/components/' + roadmapEscape(component.photo) +
    '" alt="' + name + '" loading="lazy" decoding="async"><div><h5>' + name +
    '</h5><p>' + roadmapEscape(component.description) + '</p></div></div>' +
    '<div class="roadmap-pin-table"><table><caption class="sr-only">' + name + ' Arduino Uno wiring</caption>' +
    '<thead><tr><th scope="col">Pin</th><th scope="col">Function</th><th scope="col">Arduino Uno connection</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></div>' +
    '<aside class="roadmap-tip"><strong>Watch out</strong><p>' + roadmapEscape(component.note) + '</p></aside></section>';
}

function renderRoadmapLesson(lesson, course) {
  var lessonContent = lesson.summary ? "<p>" + roadmapEscape(lesson.summary) + "</p>" : "";
  if (lesson.visualHtml) lessonContent += lesson.visualHtml;
  if (lesson.components) lessonContent += lesson.components.map(renderRoadmapComponent).join("");
  if (lesson.quiz && lesson.quiz.length) {
    lessonContent += '<div class="roadmap-quiz">' + lesson.quiz.map(function (item, questionIndex) {
      var questionPassed = roadmapQuizQuestionPassed(lesson.id, questionIndex);
      return '<div class="roadmap-quiz-item"><p class="roadmap-quiz-question">' + roadmapEscape(item.q) +
        '</p><div class="roadmap-quiz-options">' + item.options.map(function (option, optionIndex) {
          var correctAndPassed = questionPassed && optionIndex === item.answerIndex;
          return '<button class="roadmap-quiz-option' + (correctAndPassed ? " is-correct" : "") +
            '" type="button" data-quiz-question="' + questionIndex +
            '" data-quiz-option="' + optionIndex + '" aria-pressed="' +
            String(correctAndPassed) + '"' + (questionPassed ? " disabled" : "") + ">" +
            roadmapEscape(option) + "</button>";
        }).join("") + '</div><p class="roadmap-quiz-feedback" data-quiz-feedback="' + questionIndex +
        '" role="status"' + (questionPassed ? "" : " hidden") + ">" +
        (questionPassed ? roadmapEscape(item.feedback) : "") + "</p></div>";
    }).join("") + "</div>";
  }
  if (lesson.tip) {
    lessonContent += '<aside class="roadmap-tip"><strong>Beginners tip</strong><p>' +
      roadmapEscape(lesson.tip) + "</p></aside>";
  }
  if (lesson.codeSnippet) {
    lessonContent += "<pre><code>" + roadmapEscape(lesson.codeSnippet) + "</code></pre>";
  }
  var id = roadmapEscape(lesson.id);
  var title = roadmapEscape(lesson.title);
  var lessons = roadmapLessons(course);
  var finalLesson = lessons[lessons.length - 1];
  var isFinalLesson = finalLesson && finalLesson.id === lesson.id;
  var quizPassed = roadmapQuizPassed(lesson);
  var lessonType = roadmapLessonType(lesson);
  var isComplete = roadmapProgress[lesson.id] === true;
  var actions = "";
  if (lessonType === "activity") {
    actions = '<footer class="roadmap-lesson-actions"><button class="roadmap-continue" type="button" data-continue-lesson="' +
      id + '">' + (isComplete
        ? isFinalLesson ? "Finish Course" : "Continue to next lesson"
        : isFinalLesson ? "Mark complete &amp; finish course" : "Mark complete &amp; continue") +
      '</button><p class="roadmap-quiz-gate" data-activity-gate="' + id + '"' +
      (isComplete ? " hidden" : "") +
      '>Finish this activity before marking it complete.</p></footer>';
  } else if (lessonType === "quiz") {
    actions = '<footer class="roadmap-lesson-actions"><p class="roadmap-quiz-gate" data-quiz-gate="' +
      id + '"' + (quizPassed ? " hidden" : "") +
      '>Answer every quiz question correctly to complete this lesson.</p></footer>';
  }
  return '<article class="roadmap-lesson" id="roadmap-lesson-' + id +
    '" data-roadmap-lesson="' + id + '" data-roadmap-lesson-type="' + lessonType +
    '" aria-labelledby="roadmap-title-' + id + '">' +
    '<header class="roadmap-lesson-heading"><div class="roadmap-lesson-title-block">' +
    '<p class="roadmap-lesson-code-label">Lesson ' + roadmapEscape(lesson.code) + '</p>' +
    '<h4 id="roadmap-title-' + id + '" tabindex="-1">' + title + '</h4></div>' +
    '<span class="roadmap-completion-chip" data-roadmap-complete-chip="' + id + '"' +
    (isComplete ? "" : " hidden") + '>✓ Completed</span></header>' +
    '<div class="roadmap-lesson-content">' + lessonContent + '</div>' +
    actions + '<span class="roadmap-lesson-end" data-roadmap-lesson-end aria-hidden="true"></span>' +
    "</article>";
}

function clearRoadmapCompletionTracking() {
  if (roadmapCompletionObserver) {
    roadmapCompletionObserver.disconnect();
    roadmapCompletionObserver = null;
  }
  var pane = document.getElementById("roadmap-reading-pane");
  if (roadmapCompletionScrollHandler) {
    pane.removeEventListener("scroll", roadmapCompletionScrollHandler);
    roadmapCompletionScrollHandler = null;
  }
  Object.keys(roadmapCompletionTimers).forEach(function (lessonId) {
    window.clearTimeout(roadmapCompletionTimers[lessonId]);
  });
  roadmapCompletionTimers = {};
}

function completeRoadmapLesson(lesson, course, manualActivity) {
  var type = roadmapLessonType(lesson);
  if ((type === "quiz" && !roadmapQuizPassed(lesson)) ||
      (type === "activity" && !manualActivity) ||
      roadmapProgress[lesson.id] === true) return false;

  roadmapProgress[lesson.id] = true;
  window.clearTimeout(roadmapCompletionTimers[lesson.id]);
  delete roadmapCompletionTimers[lesson.id];
  saveRoadmapProgress();
  renderRoadmapCourseProgress(course);
  renderRoadmapCatalog();
  document.getElementById("roadmap-status").textContent =
    "Lesson " + lesson.code + " completed.";
  return true;
}

function observeRoadmapLessonEnds(course, module) {
  clearRoadmapCompletionTracking();
  var pane = document.getElementById("roadmap-reading-pane");
  if (!window.IntersectionObserver) return;

  roadmapCompletionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var article = entry.target.closest("[data-roadmap-lesson]");
      if (!article) return;
      var lessonId = article.getAttribute("data-roadmap-lesson");
      var lesson = module.lessons.find(function (item) { return item.id === lessonId; });
      if (!lesson || roadmapLessonType(lesson) !== "lecture" ||
          roadmapProgress[lessonId] === true) return;

      if (!entry.isIntersecting) {
        window.clearTimeout(roadmapCompletionTimers[lessonId]);
        delete roadmapCompletionTimers[lessonId];
        return;
      }
      if (roadmapCompletionTimers[lessonId]) return;

      roadmapCompletionTimers[lessonId] = window.setTimeout(function () {
        delete roadmapCompletionTimers[lessonId];
        var markerRect = entry.target.getBoundingClientRect();
        var paneRect = pane.getBoundingClientRect();
        var stillVisible = markerRect.bottom > paneRect.top &&
          markerRect.top < paneRect.bottom;
        if (stillVisible && roadmapActiveCourseId === course.id &&
            !document.getElementById("v-roadmap").hidden) {
          completeRoadmapLesson(lesson, course, false);
        }
      }, 2000);
    });
  }, { root: pane, threshold: 0 });

  pane.querySelectorAll("[data-roadmap-lesson-end]").forEach(function (marker) {
    var lessonId = marker.closest("[data-roadmap-lesson]").getAttribute("data-roadmap-lesson");
    var lesson = module.lessons.find(function (item) { return item.id === lessonId; });
    if (lesson && roadmapLessonType(lesson) === "lecture" &&
        roadmapProgress[lesson.id] !== true) {
      roadmapCompletionObserver.observe(marker);
    }
  });

  var previousScrollTop = pane.scrollTop;
  roadmapCompletionScrollHandler = function () {
    var currentScrollTop = pane.scrollTop;
    if (currentScrollTop > previousScrollTop) {
      var paneTop = pane.getBoundingClientRect().top;
      var passedLessons = [];
      module.lessons.forEach(function (lesson) {
        if (roadmapLessonType(lesson) !== "lecture" ||
            roadmapProgress[lesson.id] === true) return;
        var marker = pane.querySelector(
          '[data-roadmap-lesson="' + lesson.id + '"] [data-roadmap-lesson-end]'
        );
        if (marker && marker.getBoundingClientRect().bottom <= paneTop) {
          passedLessons.push(lesson);
        }
      });
      passedLessons.forEach(function (lesson) {
        completeRoadmapLesson(lesson, course, false);
      });
    }
    previousScrollTop = currentScrollTop;
  };
  pane.addEventListener("scroll", roadmapCompletionScrollHandler, { passive: true });
}

function renderRoadmapModule(course) {
  var activeIndex = course.modules.findIndex(function (module) {
    return module.id === roadmapActiveModuleId;
  });
  var module = course.modules[activeIndex];
  var finalModule = !!module && activeIndex === course.modules.length - 1;
  var nextButton = document.getElementById("roadmap-next-button");
  document.getElementById("roadmap-module-title").textContent =
    module ? module.title : "No modules are available yet.";
  var content = document.getElementById("roadmap-module-content");
  content.innerHTML = module && module.lessons.length
    ? module.lessons.map(function (lesson) {
      return renderRoadmapLesson(lesson, course);
    }).join("")
    : "<p>No lessons are available yet.</p>";
  if (module) observeRoadmapLessonEnds(course, module);
  content.querySelectorAll("img").forEach(function (image) {
    var zoom = document.createElement("button");
    zoom.type = "button";
    zoom.className = "roadmap-image-zoom";
    zoom.setAttribute("aria-haspopup", "dialog");
    zoom.setAttribute("aria-label", image.alt ? "Enlarge " + image.alt : "Enlarge image");
    image.before(zoom);
    zoom.appendChild(image);
  });
  document.getElementById("roadmap-previous-button").disabled = activeIndex <= 0;
  nextButton.disabled = !module;
  nextButton.classList.toggle("is-course-complete", finalModule);
  nextButton.textContent = finalModule ? "Complete Course" : "Next Module →";
  document.getElementById("roadmap-reading-pane").scrollTop = 0;
}

function selectRoadmapLesson(lessonId, course, module) {
  var moduleChanged = roadmapActiveModuleId !== module.id;
  roadmapActiveLessonId = lessonId;
  roadmapActiveModuleId = module.id;
  roadmapExpandedModules[module.id] = true;
  if (moduleChanged) renderRoadmapModule(course);
  renderRoadmapOutline(course);
}

function jumpRoadmapLesson(lessonId) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var module = course.modules.find(function (item) {
    return item.lessons.some(function (lesson) { return lesson.id === lessonId; });
  });
  if (!module) return;
  if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
  if (roadmapCompactLayout.matches) setRoadmapSidebarExpanded(false);
  selectRoadmapLesson(lessonId, course, module);

  var pane = document.getElementById("roadmap-reading-pane");
  var lesson = document.getElementById("roadmap-lesson-" + lessonId);
  document.getElementById("roadmap-title-" + lessonId).focus({ preventScroll: true });
  pane.scrollTo({
    top: pane.scrollTop + lesson.getBoundingClientRect().top - pane.getBoundingClientRect().top,
    behavior: reduceMotion.matches ? "auto" : "smooth"
  });
}

function continueRoadmapLesson(lessonId) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var lessons = roadmapLessons(course);
  var lessonIndex = lessons.findIndex(function (lesson) { return lesson.id === lessonId; });
  var lesson = lessons[lessonIndex];
  if (!lesson) return;
  if (lesson.quiz && lesson.quiz.length && !roadmapQuizPassed(lesson)) return;
  if (!completeRoadmapLesson(lesson, course, roadmapLessonType(lesson) === "activity") &&
      roadmapProgress[lesson.id] !== true) return;

  var nextLesson = lessons[lessonIndex + 1];
  if (nextLesson) {
    jumpRoadmapLesson(nextLesson.id);
    return;
  }

  var firstIncomplete = lessons.find(function (item) {
    return roadmapProgress[item.id] !== true;
  });
  if (firstIncomplete) {
    document.getElementById("roadmap-status").textContent =
      "Complete the remaining lessons before finishing this course. Moving to the first incomplete lesson.";
    jumpRoadmapLesson(firstIncomplete.id);
    return;
  }
  openRoadmapComplete(course);
}

function finishRoadmapCourse(course) {
  var firstIncomplete = roadmapLessons(course).find(function (lesson) {
    return roadmapProgress[lesson.id] !== true;
  });
  if (firstIncomplete) {
    document.getElementById("roadmap-status").textContent =
      "Complete every lesson before finishing this course. Moving to the first incomplete lesson.";
    jumpRoadmapLesson(firstIncomplete.id);
    return;
  }
  openRoadmapComplete(course);
}

function moveRoadmapModule(offset) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var activeIndex = course.modules.findIndex(function (module) {
    return module.id === roadmapActiveModuleId;
  });
  if (activeIndex < 0) return;
  if (offset > 0) {
    course.modules[activeIndex].lessons.forEach(function (lesson) {
      if (roadmapLessonType(lesson) === "lecture") {
        completeRoadmapLesson(lesson, course, false);
      }
    });
  }
  var nextModule = course.modules[activeIndex + offset];
  if (nextModule) {
    var firstLesson = nextModule.lessons[0];
    if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
    selectRoadmapLesson(firstLesson ? firstLesson.id : null, course, nextModule);
    document.getElementById("roadmap-module-title").focus({ preventScroll: true });
  } else if (offset > 0) {
    finishRoadmapCourse(course);
  }
}

function handleRoadmapQuizClick(button) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var lessonId = button.closest("[data-roadmap-lesson]").getAttribute("data-roadmap-lesson");
  var module = course.modules.find(function (item) { return item.id === roadmapActiveModuleId; });
  var lesson = module && module.lessons.find(function (item) { return item.id === lessonId; });
  if (!lesson || !lesson.quiz) return;
  var questionIndex = Number(button.getAttribute("data-quiz-question"));
  var optionIndex = Number(button.getAttribute("data-quiz-option"));
  var question = lesson.quiz[questionIndex];
  if (!question) return;
  var item = button.closest(".roadmap-quiz-item");
  var feedback = item.querySelector(".roadmap-quiz-feedback");
  if (roadmapQuizQuestionPassed(lessonId, questionIndex)) return;
  item.querySelectorAll(".roadmap-quiz-option").forEach(function (option) {
    option.classList.remove("is-correct", "is-wrong");
    option.setAttribute("aria-pressed", "false");
  });
  var correct = optionIndex === question.answerIndex;
  button.classList.add(correct ? "is-correct" : "is-wrong");
  button.setAttribute("aria-pressed", String(correct));
  feedback.hidden = false;
  feedback.classList.toggle("is-correct", correct);
  feedback.classList.toggle("is-wrong", !correct);
  feedback.textContent = correct ? question.feedback : "Not quite—try another option!";
  if (correct) {
    button.closest(".roadmap-quiz-options").querySelectorAll(".roadmap-quiz-option").forEach(function (option) {
      option.disabled = true;
    });
    if (!roadmapQuizProgress[lessonId]) {
      roadmapQuizProgress[lessonId] = [];
    }
    roadmapQuizProgress[lessonId][questionIndex] = true;
    saveRoadmapQuizProgress();
    if (roadmapQuizPassed(lesson)) {
      completeRoadmapLesson(lesson, course, false);
      feedback.textContent += " Quiz passed. This lesson is complete.";
    }
  }
}

var ROADMAP_SURVEY_KEY = "mrsp_course_surveys";
var roadmapSurveyRating = 0;
var roadmapModalReturnFocus = null;

function showRoadmapModalStep(step) {
  ["summary", "survey", "done"].forEach(function (name) {
    document.getElementById("roadmap-complete-" + name).hidden = name !== step;
  });
  var heading = document.querySelector("#roadmap-complete-" + step + " h2");
  heading.closest('[role="dialog"]').setAttribute("aria-labelledby", heading.id);
  heading.focus();
}

function resetRoadmapSurvey() {
  roadmapSurveyRating = 0;
  document.getElementById("roadmap-survey-comment").value = "";
  document.getElementById("roadmap-survey-error").hidden = true;
  document.querySelectorAll("[data-survey-rate]").forEach(function (button) {
    button.setAttribute("aria-pressed", "false");
  });
}

function openRoadmapComplete(course) {
  var stats = roadmapCourseStats(course);
  if (stats.completed !== stats.total) {
    finishRoadmapCourse(course);
    return;
  }
  renderRoadmapCourseProgress(course);
  renderRoadmapCatalog();
  document.getElementById("roadmap-complete-course").textContent = course.title;
  resetRoadmapSurvey();
  roadmapModalReturnFocus = document.activeElement;
  var modal = document.getElementById("roadmap-complete-modal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  showRoadmapModalStep("survey");
}

function closeRoadmapComplete(backToCatalog) {
  document.getElementById("roadmap-complete-modal").hidden = true;
  document.body.style.overflow = "";
  resetRoadmapSurvey();
  if (backToCatalog) closeRoadmapCourse();
  else if (roadmapModalReturnFocus && roadmapModalReturnFocus.focus) roadmapModalReturnFocus.focus();
}

function initializeRoadmapComplete() {
  var modal = document.getElementById("roadmap-complete-modal");
  document.getElementById("roadmap-complete-close").addEventListener("click", function () { closeRoadmapComplete(false); });
  modal.addEventListener("click", function (event) { if (event.target === modal) closeRoadmapComplete(false); });
  document.getElementById("roadmap-complete-survey-open").addEventListener("click", function () { showRoadmapModalStep("survey"); });
  document.getElementById("roadmap-complete-back").addEventListener("click", function () { closeRoadmapComplete(true); });
  document.getElementById("roadmap-survey-cancel").addEventListener("click", function () { showRoadmapModalStep("summary"); });
  document.getElementById("roadmap-survey-done-back").addEventListener("click", function () { closeRoadmapComplete(true); });
  document.querySelectorAll("[data-survey-rate]").forEach(function (button) {
    button.addEventListener("click", function () {
      roadmapSurveyRating = Number(button.getAttribute("data-survey-rate"));
      document.getElementById("roadmap-survey-error").hidden = true;
      document.querySelectorAll("[data-survey-rate]").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
  });
  document.getElementById("roadmap-survey-submit").addEventListener("click", function () {
    if (!roadmapSurveyRating) {
      document.getElementById("roadmap-survey-error").hidden = false;
      return;
    }
    try {
      var surveys = JSON.parse(window.localStorage.getItem(ROADMAP_SURVEY_KEY) || "[]");
      surveys.push({
        courseId: roadmapActiveCourseId,
        rating: roadmapSurveyRating,
        comment: document.getElementById("roadmap-survey-comment").value.trim(),
        date: new Date().toISOString()
      });
      window.localStorage.setItem(ROADMAP_SURVEY_KEY, JSON.stringify(surveys));
    } catch (error) {}
    showRoadmapModalStep("done");
  });
  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeRoadmapComplete(false);
    } else if (event.key === "Tab") {
      var focusable = Array.prototype.filter.call(
        modal.querySelectorAll("button, textarea, a[href]"),
        function (element) { return element.offsetParent !== null; }
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}

function initializeRoadmapImageLightbox() {
  var lightbox = document.createElement("dialog");
  lightbox.id = "roadmap-image-lightbox";
  lightbox.className = "roadmap-image-lightbox";
  lightbox.setAttribute("aria-label", "Image preview");
  lightbox.innerHTML = '<div class="roadmap-image-lightbox-panel">' +
    '<button class="roadmap-image-lightbox-close" type="button" aria-label="Close image preview" autofocus>×</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure></div>';
  document.body.appendChild(lightbox);

  var preview = lightbox.querySelector("img");
  var caption = lightbox.querySelector("figcaption");
  var trigger = null;
  document.getElementById("roadmap-module-content").addEventListener("click", function (event) {
    var button = event.target.closest(".roadmap-image-zoom");
    if (!button) return;
    var image = button.querySelector("img");
    var source = image.currentSrc || image.src;
    if (!source) return;

    trigger = button;
    preview.src = source;
    preview.alt = image.alt;
    caption.textContent = image.alt;
    caption.hidden = !image.alt;
    lightbox.showModal();
  });
  lightbox.querySelector("button").addEventListener("click", function () {
    lightbox.close();
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", function () {
    if (lightbox.open) return;
    preview.removeAttribute("src");
    if (trigger && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
    trigger = null;
  });
}

function initializeRoadmap() {
  loadRoadmapProgress();
  nav.querySelector('a[href="/roadmap"]').addEventListener("click", function () {
    if (roadmapActiveCourseId) closeRoadmapCourse();
    setMenu(false);
  });
  document.getElementById("roadmap-search").addEventListener("input", renderRoadmapCatalog);
  var modulesContainer = document.getElementById("roadmap-modules");
  modulesContainer.addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var moduleButton = event.target.closest("[data-toggle-module]");
    var lessonButton = event.target.closest("[data-select-lesson]");
    if ((moduleButton || lessonButton) && roadmapCourseEntryCleanup) {
      roadmapCourseEntryCleanup();
    }
    if (moduleButton && modulesContainer.contains(moduleButton)) {
      var moduleId = moduleButton.getAttribute("data-toggle-module");
      var expanded = moduleButton.getAttribute("aria-expanded") !== "true";
      roadmapExpandedModules[moduleId] = expanded;
      moduleButton.setAttribute("aria-expanded", String(expanded));
      moduleButton.closest(".roadmap-module").querySelector(".roadmap-module-lessons").hidden = !expanded;
    } else if (lessonButton && modulesContainer.contains(lessonButton)) {
      jumpRoadmapLesson(lessonButton.getAttribute("data-select-lesson"));
    }
  });
  document.querySelectorAll("[data-roadmap-level]").forEach(function (button) {
    button.addEventListener("click", function () {
      roadmapSelectedLevel = button.getAttribute("data-roadmap-level");
      renderRoadmapCatalog();
    });
  });
  document.getElementById("roadmap-grid-button").addEventListener("click", function () {
    roadmapViewMode = "grid";
    renderRoadmapCatalog();
  });
  document.getElementById("roadmap-list-button").addEventListener("click", function () {
    roadmapViewMode = "list";
    renderRoadmapCatalog();
  });
  document.getElementById("roadmap-back-button").addEventListener("click", closeRoadmapCourse);
  document.getElementById("roadmap-sidebar-toggle").addEventListener("click", function () {
    if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
    var expanded = this.getAttribute("aria-expanded") !== "true";
    setRoadmapSidebarExpanded(expanded);
    if (expanded && roadmapCompactLayout.matches) {
      document.querySelector('.roadmap-tabs button[aria-pressed="true"]').focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !roadmapCompactLayout.matches ||
        document.getElementById("v-roadmap").hidden ||
        !document.getElementById("roadmap-complete-modal").hidden ||
        document.getElementById("roadmap-sidebar").hidden) return;
    setRoadmapSidebarExpanded(false);
    document.getElementById("roadmap-sidebar-toggle").focus({ preventScroll: true });
  });
  if (roadmapCompactLayout.addEventListener) {
    roadmapCompactLayout.addEventListener("change", syncRoadmapSidebarLayout);
  } else {
    roadmapCompactLayout.addListener(syncRoadmapSidebarLayout);
  }
  document.getElementById("roadmap-outline-tab").addEventListener("click", function () {
    setRoadmapTab("outline");
  });
  document.getElementById("roadmap-resources-tab").addEventListener("click", function () {
    setRoadmapTab("resources");
  });
  document.getElementById("roadmap-outline-search").addEventListener("input", function () {
    var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
    if (course) renderRoadmapOutline(course);
  });
  document.getElementById("roadmap-previous-button").addEventListener("click", function () {
    moveRoadmapModule(-1);
  });
  document.getElementById("roadmap-next-button").addEventListener("click", function () {
    moveRoadmapModule(1);
  });
  document.getElementById("roadmap-resources").addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var jump = event.target.closest("[data-jump-lesson]");
    if (jump) {
      setRoadmapTab("outline");
      jumpRoadmapLesson(jump.getAttribute("data-jump-lesson"));
    }
  });
  document.getElementById("roadmap-module-content").addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var continueButton = event.target.closest("[data-continue-lesson]");
    var option = event.target.closest(".roadmap-quiz-option");
    if (continueButton && !continueButton.disabled) {
      continueRoadmapLesson(continueButton.getAttribute("data-continue-lesson"));
    }
    if (option) handleRoadmapQuizClick(option);
  });
  initializeRoadmapComplete();
  initializeRoadmapImageLightbox();
  renderRoadmapCatalog();
}

function routeView() {
  var h = routeNameForPath(location.pathname);
  if (h && location.pathname !== ROUTE_PATHS[h]) {
    history.replaceState(null, "", ROUTE_PATHS[h] + location.search + location.hash);
  }
  if (location.hash) {
    var legacyRoute = routeNameForHash(location.hash);
    if (legacyRoute) {
      h = legacyRoute;
      history.replaceState(null, "", ROUTE_PATHS[h] + location.search);
    } else if (h && !firstRoute) {
      return;
    }
  }
  if (!h) {
    h = "home";
    history.replaceState(null, "", "/" + location.search);
  }
  if (h !== "roadmap") {
    if (!document.getElementById("roadmap-complete-modal").hidden) closeRoadmapComplete(false);
    var lightbox = document.getElementById("roadmap-image-lightbox");
    if (lightbox.open) lightbox.close();
  }
  document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== "v-" + h; });
  var activeView = document.getElementById("v-" + h);
  if (h === "events") syncEventsMonthListHeight();
  if (h === "roadmap" && roadmapActiveCourseId) closeRoadmapCourse();
  if (!firstRoute) {
    activeView.classList.remove("view-enter");
    void activeView.offsetWidth;
    activeView.classList.add("view-enter");
  }
  document.querySelectorAll(".bar a").forEach(function (a) {
    if (a.getAttribute("href") === ROUTE_PATHS[h]) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  var heading = document.querySelector("#v-" + h + " h1");
  document.title = h === "home" ? HOME_TITLE : heading.textContent + " | MRSP-UCC";
  setMenu(false);
  window.scrollTo(0, 0);
  if (!firstRoute) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  firstRoute = false;
}
window.addEventListener("popstate", routeView);
window.addEventListener("hashchange", routeView);
initializeEventsCalendar();
initializeRoadmap();
routeView();