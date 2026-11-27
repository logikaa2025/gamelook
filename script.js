const search = document.querySelector("#search");
const cards = document.querySelectorAll(".game-card");
const likes = document.querySelectorAll(".like");
const counter = document.querySelector("#counter");
const empty = document.querySelector("#empty");

// Кількість ігор

counter.textContent = "Ігор: " + cards.length;

// Пошук ігор

search.addEventListener("input", function () {
    let count = 0;

    cards.forEach(function (card) {
        let name = card.dataset.name.toLowerCase();

        if (name.includes(search.value.toLowerCase())) {
            card.style.display = "";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    counter.textContent = "Ігор: " + count;
    empty.hidden = count !== 0;
});

// Додавання в обране

likes.forEach(function (like) {
    like.addEventListener("click", function () {
        if (like.textContent === "♡") {
            like.textContent = "♥";
            like.style.color = "red";
        } else {
            like.textContent = "♡";
            like.style.color = "";
        }
    });
});

// Кнопка «Обране»

document.querySelector("#favorites").onclick = function () {
    document.querySelector("#catalogTitle").textContent = "Обрані ігри ♡";
    search.value = "";

    let count = 0;

    cards.forEach(function (card) {
        if (card.querySelector(".like").textContent === "♥") {
            card.style.display = "";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    counter.textContent = "Ігор: " + count;
    empty.hidden = count !== 0;
};

// Кнопка «Головна»

document.querySelector("#home").onclick = function () {
    document.querySelector("#catalogTitle").textContent = "Популярні ігри 🔥";

    search.value = "";

    cards.forEach(function (card) {
        card.style.display = "";
    });

    counter.textContent = "Ігор: " + cards.length;
    empty.hidden = true;
};

// Кнопка «Акаунт»

document.querySelector("#account").onclick = function () {
    let name = prompt("Введіть ваше ім'я:");

    if (name) {
        alert("Вітаємо, " + name + "! Раді бачити вас у GameLook!");
        this.textContent = name;
    }
};

// Підсвічування активної кнопки

const buttons = document.querySelectorAll(".ret");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        buttons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
    });
});