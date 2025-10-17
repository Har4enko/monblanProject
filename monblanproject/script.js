document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const today = new Date();
  const formattedDate = today.toLocaleDateString("uk-UA").replace(/\./g, "-");
  document.getElementById("current-date").textContent = formattedDate;

  // Flatpickr
  flatpickr("#date1", { dateFormat: "d-m-Y", onChange: updateUploadedDates });
  flatpickr("#date2", { dateFormat: "d-m-Y", onChange: updateUploadedDates });

  function updateUploadedDates(selectedDates, dateStr) {
    const uploadedSpans = document.querySelectorAll(
      ".content__datepicker-value"
    );
    uploadedSpans.forEach((el) => (el.textContent = dateStr));
  }

  // Toggle Grid/List
  const toggleButtons = document.querySelectorAll(".view-toggle__btn");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleButtons.forEach((b) =>
        b.classList.remove("view-toggle__btn--active")
      );
      btn.classList.add("view-toggle__btn--active");
      const view = btn.dataset.view;
      const items = content.querySelectorAll(".content__item");

      // Animation
      items.forEach((item) => item.classList.add("fade-out"));

      setTimeout(() => {
        if (view === "grid") {
          content.classList.remove("content--list");
          content.classList.add("content--grid");
        } else {
          content.classList.remove("content--grid");
          content.classList.add("content--list");
        }
        items.forEach((item) => item.classList.remove("fade-out"));
      }, 200);
    });
  });

  // Cards adding
  let cardCount = 0;

  function generateFakeCard(id) {
    return {
      img: `https://picsum.photos/200/150?random=${Math.floor(
        Math.random() * 1000
      )}`,
      today: formattedDate,
      uploadedDate: formattedDate,
    };
  }

  function createCardElement(data) {
    const div = document.createElement("div");
    div.className = "content__item fade-out";
    div.innerHTML = `
      <img src="${data.img}" class="content__img" alt="Image" />
      <div class="content__text-wrapper">
          <div class="content__today">
            <div>Today</div>
            <div>
              <img class="header__image" src="./assets/heart.svg" alt="heart" />
              <span>98</span>
            </div>
            <div>
              <img class="header__image" src="./assets/message.svg" alt="message" />
              <span>123</span>
            </div>
          </div>
          <div class="content__today">
            <div><span class="content__current-date">${data.today}</span></div>
            <div>
              <img class="header__image" src="./assets/heart.svg" alt="heart" />
              <span>98</span>
            </div>
            <div>
              <img class="header__image" src="./assets/message.svg" alt="message" />
              <span>123</span></div>
            </div>
          </div>
        <div class="content__uploaded">
          <span>Image uploaded:</span>
          <span class="content__datepicker-value">${data.uploadedDate}</span>
        </div>
      </div>
    `;
    return div;
  }

  function loadCards(count = 8) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      cardCount++;
      const cardData = generateFakeCard(cardCount);
      const cardEl = createCardElement(cardData);
      fragment.appendChild(cardEl);
      setTimeout(() => cardEl.classList.remove("fade-out"), 50);
    }
    content.appendChild(fragment);
  }

  loadCards();

  content.classList.add("content--grid");
});
