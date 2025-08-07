const inputSlider = document.getElementById("inputSlider");
const sliderValue = document.getElementById("sliderValue");
const passBox = document.getElementById("passBox");
const lowercaseEL = document.getElementById("lowercase");
const uppercaseEL = document.getElementById("uppercase");
const numberEL = document.getElementById("numbers");
const symbolsEL = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyIcon = document.getElementById("copyIcon");

const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+{}[]|:;<>?/";

sliderValue.textContent = inputSlider.value;

inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});

generateBtn.addEventListener("click", () => {
  passBox.value = generatePassword();
});

function generatePassword() {
  const length = inputSlider.value;
  let characters = "";
  let password = "";

  if (lowercaseEL.checked) characters += lowercaseLetters;
  if (uppercaseEL.checked) characters += uppercaseLetters;
  if (numberEL.checked) characters += numbers;
  if (symbolsEL.checked) characters += symbols;

  if (characters.length === 0) return "Please select at least one option";

  for (let i = 0; i < length; i++) {
    password += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return password;
}

copyIcon.addEventListener("click", () => {
  if (passBox.value && passBox.value.length >= 10) {
    navigator.clipboard.writeText(passBox.value);
    copyIcon.innerHTML = "check";
    setTimeout(() => {
      copyIcon.innerHTML = "content_copy";
    }, 3000);
  }
});
