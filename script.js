const API_KEY = "hSIgBlqdcgqRy88oljvHcPIbMsJ5aJ5ikbAypUlT";
const API_URL = "https://api.nasa.gov/planetary/apod";

const startInput = document.querySelector("#start");
const btnBuscar = document.querySelector("#btnBuscar");
const resultsSection = document.querySelector("#results");

async function fetchApod(date) {
  const url = `${API_URL}?api_key=${API_KEY}&date=${date}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    renderApod(data);
  } catch (error) {
    renderError(error.message);
  }
}

function renderApod(data) {
  const media =
    data.media_type === "video"
      ? `<div class="ratio ratio-16x9 mb-3"><iframe src="${data.url}" title="${data.title}" allowfullscreen></iframe></div>`
      : `<img src="${data.url}" class="img-fluid w-100" alt="${data.title}" />`;

  resultsSection.innerHTML = `
    <div class="card shadow-sm mt-4 animate__animated animate__fadeIn">
      <div class="card-body p-4 p-md-5">
        <div class="row align-items-center">
          <div class="col-lg-7">
            ${media}
          </div>
          <div class="col-lg-5">
            <p class="badge bg-primary mb-2">${data.date}</p>
            <h2 class="card-title h1">${data.title}</h2>
            <p class="explanation-text mt-3">${data.explanation}</p>
            <hr>
            <p class="text-secondary small"><strong>Crédito:</strong> ${data.copyright || "NASA Public Domain"}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderError(message) {
  resultsSection.innerHTML = `
    <div class="alert alert-danger" role="alert">
      No se pudo cargar la imagen del día: ${message}
    </div>
  `;
}

btnBuscar.addEventListener("click", () => {
  const selectedDate = startInput.value;
  if (!selectedDate) {
    renderError("Selecciona una fecha válida.");
    return;
  }

  fetchApod(selectedDate);
});

if (startInput.value) {
  fetchApod(startInput.value);
}

//funcion que permita manejar la fecha
function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const months = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  return `${year}-${months}-${date}`;
}

const today = getTodayDate();
startInput.min = "1995-06-16";
startInput.max = today;
startInput.value = today;
