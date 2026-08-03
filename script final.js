let attempts = 0;
const maxAttempts = 3;
const correctPassword = "interlinked";
const secretButton = document.getElementById("secretButton");
const secretContent = document.getElementById("secretContent");
const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");
const helpButton = document.getElementById("helpButton");
const helpMessage = document.getElementById("helpMessage");
const heart = document.querySelector(".heart");
const newScreen = document.getElementById("newScreen");
const newWindow = document.getElementById("newWindow");
const secondWindow = document.getElementById("secondWindow");
const topImage = document.getElementById("topImage");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const invitationBox = document.getElementById("invitationBox");
const nextButton = document.getElementById("nextButton");
const thirdWindow = document.getElementById("thirdWindow");
const placeButtons = document.querySelectorAll(".placeButton");
const fourthWindow = document.getElementById("fourthWindow");
const finalDate = document.getElementById("finalDate");
const finalHour = document.getElementById("finalHour");
const finalPlace = document.getElementById("finalPlace");
const placeNextButton = document.getElementById("placeNextButton");
const canvas = document.getElementById("signatureCanvas");
const ctx = canvas.getContext("2d");

secretButton.addEventListener("click", () => {
    secretContent.style.display = "block";
});

passwordInput.addEventListener("keydown", (e) => {

    if (e.key !== "Enter") {
        return;
    }

    const input = passwordInput.value.trim();

    if (input === correctPassword) {

        errorMessage.textContent = "Access granted!";
        errorMessage.style.color = "green";
        errorMessage.classList.remove("hidden");

        passwordInput.value = "";
        attempts = 0;

        heart.classList.add("zoom");

        setTimeout(() => {

    heart.style.display = "none";
    secretContent.style.display = "none";

    newScreen.classList.add("show");

    newWindow.style.display = "block";

}, 1500);
        return;
    }

    if (attempts < maxAttempts) {

        attempts++;

        errorMessage.textContent =
            `Incorrect password. ${maxAttempts - attempts} attempts left.`;

        errorMessage.style.color = "red";
        errorMessage.classList.remove("hidden");

        if (attempts === maxAttempts) {
            helpButton.classList.remove("hidden");
        }
    }

    else {
        errorMessage.textContent =
            "No attempts left. Click Help for assistance.";

        errorMessage.style.color = "red";
        errorMessage.classList.remove("hidden");
    }

    passwordInput.value = "";
});

helpButton.addEventListener("click", () => {
    helpMessage.classList.remove("hidden");
});

const imageNormal = "qst image 2.png";
const imageNo = "ehm image 2.png";

noButton.addEventListener("mouseenter", () => {

    topImage.src = imageNo;
    topImage.classList.remove("image1");
    topImage.classList.add("image2");
    const maxX =
        invitationBox.clientWidth -
        noButton.offsetWidth -
        20;
    const maxY =
        invitationBox.clientHeight -
        noButton.offsetHeight -
        20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noButton.style.position = "absolute";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
});

yesButton.addEventListener("click", () => {

    newWindow.style.display = "none";
    secondWindow.style.display = "block";

});
nextButton.addEventListener("click", () => {

    secondWindow.style.display = "none";

    thirdWindow.style.display = "block";

});
placeButtons.forEach(button => {
    button.addEventListener("click", () => {

        placeButtons.forEach(btn => {
            btn.classList.remove("selected");
        });
        button.classList.add("selected");
    });
});
placeNextButton.addEventListener("click", () => {
    const date = document.getElementById("datePicker").value;
    const hour = document.getElementById("hourPicker").value;
    const selectedButton = document.querySelector(".placeButton.selected");

    let place = "";

    if (selectedButton) {
        place = selectedButton.parentElement
            .querySelector(".placeName")
            .textContent;
    }
    finalDate.textContent = date;
    finalHour.textContent = hour;
    finalPlace.textContent = place;
    thirdWindow.style.display = "none";
    fourthWindow.style.display = "block";
});
let drawing = false;
canvas.addEventListener("mousedown", (e) => {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(
        e.offsetX,
        e.offsetY
    );
});
canvas.addEventListener("mousemove", (e) => {

    if (!drawing) return;
    ctx.lineTo(
        e.offsetX,
        e.offsetY
    );
    ctx.strokeStyle = "#3d0264ff";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.stroke();

});
canvas.addEventListener("mouseup", () => {
    drawing = false;
});
canvas.addEventListener("mouseleave", () => {
    drawing = false;
});