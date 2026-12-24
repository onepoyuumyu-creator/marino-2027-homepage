
/* ===== パスワード認証 ===== */

const correctPassword = "1022";

const passwordInput = document.getElementById("site-password");
const passwordButton = document.getElementById("password-button");
const passwordError = document.getElementById("password-error");

function checkPassword() {
    if (passwordInput.value.trim() === correctPassword) {

        document.getElementById("password-screen").style.display = "none";
        document.getElementById("main-site").style.display = "block";

    } else {

        passwordError.textContent =
            " 違います";

        passwordInput.value = "";
    }
}

passwordButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkPassword();
    }
});


/* ===== おみくじ ===== */

const fortunes = [
    {
        result: "大吉",
        message: "タダで引けるおみくじに一喜一憂してないよね？"
    },
    {
        result: "吉",
        message: "The普通"
    },
    {
        result: "中吉",
        message: "中途半端な人間にはならないようにしよう"
    },
    {
        result: "小吉",
        message: "小さい器だと思われないようにしよう"
    },
    {
        result: "末吉",
        message: "昇太郎にお年玉を渡すのが良いでしょう"
    },
    {
        result: "凶",
        message: "これが普通だと思ったほうがいい、油断してはいけない。"
    }
];

const drawButton = document.getElementById("draw-button");

drawButton.addEventListener("click", function() {

    const randomIndex = Math.floor(
        Math.random() * fortunes.length
    );

    const fortune = fortunes[randomIndex];

    document.getElementById("omikuji-result").textContent =
        fortune.result;

    document.getElementById("omikuji-message").textContent =
        fortune.message;

    const resultBox = document.getElementById("omikuji-result");

    resultBox.style.transform = "scale(1.15)";

    setTimeout(function() {
        resultBox.style.transform = "scale(1)";
    }, 250);

});


/* ===== 花びらを降らせる ===== */

const floatingArea = document.getElementById("floating-area");

const petals = ["🌸", "🌺", "✨", "🎊", "❀"];

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        petals[Math.floor(Math.random() * petals.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (15 + Math.random() * 25) + "px";

    petal.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    floatingArea.appendChild(petal);

    setTimeout(function() {
        petal.remove();
    }, 11000);

}

setInterval(createPetal, 700);
