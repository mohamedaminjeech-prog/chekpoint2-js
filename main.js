// select HTML elements

let colorBox = document.getElementById("color-box");

let colorBtn = document.getElementById("color-btn");

let copyBtn = document.getElementById("copy-btn")


function getRandomColor() {
    var result = "#" + Math.floor(Math.random() * 16777215).toString(16); 
    return result
}

function applyColor() {
        var randomColor = getRandomColor();
        colorBox.style.backgroundColor = randomColor;
        colorBox.innerHTML = randomColor;
        colorBox.style.boxShadow = "0px 4px 24px " + randomColor;
}

colorBtn.addEventListener("click", function() {
    applyColor()
})

document.addEventListener("DOMContentLoaded", function () {
    applyColor()
});


// add event listener to copy button
copyBtn.addEventListener("click", function () {
  var colorText = colorBox.innerHTML;
  navigator.clipboard
    .writeText(colorText)
    .then(function () {
      // Set message dynamically
      document.getElementById("toastBody").textContent =
        "Color copied: " + colorText;

      // Initialize and show toast
      var toastElement = document.getElementById("copyToast");
      var toast = new bootstrap.Toast(toastElement);
      toast.show();
    })
    .catch(function (err) {
      console.error("Failed to copy: ", err);
    });
});


colorBox.addEventListener("click", function () {
  var colorText = colorBox.innerHTML;
  navigator.clipboard
    .writeText(colorText)
    .then(function () {
      // Set message dynamically
      document.getElementById("toastBody").textContent =
        "Color copied: " + colorText;

      // Initialize and show toast
      var toastElement = document.getElementById("copyToast");
      var toast = new bootstrap.Toast(toastElement);
      toast.show();
    })
    .catch(function (err) {
      console.error("Failed to copy: ", err);
    });
});