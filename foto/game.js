const btn = document.querySelector(".kyputu");
const gameName = document.querySelector("h1").textContent;
const price = document.querySelector(".price h2").textContent;

btn.addEventListener("click", function () {

    const answer = confirm(
        "Бажаєте отримати " + gameName +
        "?\nВартість: " + price
    );

    if (answer) {
        alert("Ваше замовлення успішно оформлено! Дякуємо, що обрали GameLook!");

        btn.textContent = "✓ Отримано";
        btn.disabled = true;
        btn.style.backgroundColor = "#258754";
    }

});