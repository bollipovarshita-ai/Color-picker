const colorPicker = document.getElementById("colorPicker");
const colorCode = document.getElementById("colorCode");

colorPicker.addEventListener("input", function () {

    const selectedColor = colorPicker.value;

    document.body.style.backgroundColor = selectedColor;

    colorCode.textContent = selectedColor;
});