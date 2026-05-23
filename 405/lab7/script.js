const ACCESS_KEY = "grUtc_G4SuInTbj1GC13p9o-SnFg_UDD1c4ULcAo8JQ";

const searchInput = document.getElementById("searchInput");
const xhrBtn = document.getElementById("xhrBtn");
const promiseBtn = document.getElementById("promiseBtn");
const asyncBtn = document.getElementById("asyncBtn");
const gallery = document.getElementById("gallery");
const message = document.getElementById("message");

function getSearchUrl(query) {
  return `https://api.unsplash.com/search/photos?query=${query}&per_page=8`;
}

function clearGallery() {
  gallery.innerHTML = "";
}

function showMessage(text) {
  message.textContent = text;
}

function displayImages(images) {
  clearGallery();

  images.forEach(photo => {
    const img = document.createElement("img");
    img.src = photo.urls.regular;
    img.alt = photo.alt_description || "Unsplash image";

    img.addEventListener("mouseover", () => {
      img.style.opacity = "0.85";
    });

    img.addEventListener("mouseout", () => {
      img.style.opacity = "1";
    });

    gallery.appendChild(img);
  });
}

function getQuery() {
  const query = searchInput.value.trim();

  if (query === "") {
    showMessage("Please enter a search word.");
    return null;
  }

  return query;
}

/* 1) XHR */
xhrBtn.addEventListener("click", () => {
  const query = getQuery();
  if (!query) return;

  showMessage("Loading using XHR...");

  const xhr = new XMLHttpRequest();
  xhr.open("GET", getSearchUrl(query));
  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
      showMessage("Images loaded using XHR.");
    } else {
      showMessage("Error loading images using XHR.");
    }
  };

  xhr.onerror = function () {
    showMessage("Network error using XHR.");
  };

  xhr.send();
});

/* 2) Fetch with Promises */
promiseBtn.addEventListener("click", () => {
  const query = getQuery();
  if (!query) return;

  showMessage("Loading using fetch promises...");

  fetch(getSearchUrl(query), {
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`
    }
  })
    .then(response => response.json())
    .then(data => {
      displayImages(data.results);
      showMessage("Images loaded using fetch promises.");
    })
    .catch(() => {
      showMessage("Error loading images using fetch promises.");
    });
});

/* 3) Fetch with Async/Await */
asyncBtn.addEventListener("click", async () => {
  const query = getQuery();
  if (!query) return;

  showMessage("Loading using async/await...");

  try {
    const response = await fetch(getSearchUrl(query), {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`
      }
    });

    const data = await response.json();
    displayImages(data.results);
    showMessage("Images loaded using async/await.");
  } catch (error) {
    showMessage("Error loading images using async/await.");
  }
});

/* Keyboard event: press Enter to search */
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    asyncBtn.click();
  }
});