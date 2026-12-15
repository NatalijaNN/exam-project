/* ---------- 1. LANGUAGE BUTTON (uses the browser's built-in translator) ---------- */

const langButton = document.querySelector(".lang-button");

langButton.addEventListener("click", async function () {
  // If the page is already in Danish, reloads it to get English back
  if (document.documentElement.lang === "da") {
    location.reload();
    return;
  }

  // Only Chrome and Edge on a computer have the built-in translator
  if (!("Translator" in window)) {
    alert("Your browser can't translate automatically. Right-click the page and choose 'Translate'.");
    return;
  }

  const translator = await Translator.create({ sourceLanguage: "en", targetLanguage: "da" });
  const texts = document.querySelectorAll("h1, h2, h3, p, a, button, span, small");

  for (const text of texts) {
    // Only translates elements with plain text inside, and skips translate="no"
    if (text.children.length === 0 && !text.closest("[translate='no']")) {
      text.textContent = await translator.translate(text.textContent);
    }
  }

  document.documentElement.lang = "da";
  document.querySelector(".lang-da").classList.add("active");
  document.querySelector(".lang-en").classList.remove("active");
});

/* ---------- 2. BULLETIN BOARD OVERLAY ---------- */

const overlay = document.querySelector("#overlay");

// The overlay only exists on index.html, so we check first
if (overlay) {
  const openButton = document.querySelector("#open-overlay");
  const closeButton = document.querySelector("#close-overlay");
  const sendButton = document.querySelector("#send-post");
  const postForm = document.querySelector("#post-form");
  const postDone = document.querySelector("#post-done");
  const postedText = document.querySelector("#posted-text");
  const board = document.querySelector(".board");

  // Open the overlay
  openButton.addEventListener("click", function () {
    overlay.classList.add("open");
    postForm.classList.remove("hidden");
    postDone.classList.add("hidden");
    postInput.value = "";
  });

  // Close the overlay with the X
  closeButton.addEventListener("click", function () {
    overlay.classList.remove("open");
  });


  // Send the post
  sendButton.addEventListener("click", async function () {
    const text = postInput.value.trim();

    // Do nothing if the text area is empty
    if (text === "") {
      return;
    }

    // Show the "Your post is up!" part of the overlay
    postedText.textContent = text;
    postForm.classList.add("hidden");
    postDone.classList.remove("hidden");

    // Make a new pink note and put it on the board
    const newNote = document.createElement("article");
    newNote.classList.add("note");

    const noteText = document.createElement("p");
    noteText.textContent = text;
    noteText.setAttribute("translate", "no"); // keep the post exactly as it was written

    const noteTime = document.createElement("small");
    noteTime.textContent = "Posted just now";
    noteTime.dataset.en = "Posted just now";

    // If the page is in Danish, translate the "Posted just now" text too
    if (localStorage.getItem("language") === "da" && translator !== null) {
      noteTime.textContent = await translator.translate("Posted just now");
    }

    newNote.appendChild(noteText);
    newNote.appendChild(noteTime);
    board.insertBefore(newNote, openButton);
  });
}

/* ---------- 3. EVENT FILTER BUTTONS (All / Events / Sessions) ---------- */

const filterButtons = document.querySelectorAll("[data-filter]");
const eventRows = document.querySelectorAll(".event-row");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const filter = button.dataset.filter; // "all", "event" or "session"

    // Make only the clicked button lime
    filterButtons.forEach(function (otherButton) {
      otherButton.classList.remove("chip-active");
    });
    button.classList.add("chip-active");

    // Show the rows that match, hide the others
    eventRows.forEach(function (row) {
      if (filter === "all" || row.dataset.type === filter) {
        row.style.display = "flex";
      } else {
        row.style.display = "none";
      }
    });

    // Go back to the top of the list
    document.querySelector(".event-list").scrollTop = 0;
  });
});

/* ---------- 4. PHONE MENU BUTTON ---------- */

const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("nav");

// Show or hide the links when the menu button is clicked
menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Close the menu again when a link in it is clicked
nav.addEventListener("click", function () {
  nav.classList.remove("open");
});