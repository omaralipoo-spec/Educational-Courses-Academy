const form = document.querySelector("form");
const messageBox = document.querySelector(".message-box textarea");
const counter = document.querySelector(".message-box small");
const nameInput = document.querySelector('input[type="text"]');
const emailInput = document.querySelector('input[type="email"]');
const phoneInput = document.querySelector('input[type="tel"]');
const submitBtn = form ? form.querySelector('button[type="submit"], .submit') : null;

let statusMsg = null;
if (form && submitBtn) {
  statusMsg = document.createElement("p");
  statusMsg.style.marginTop = "12px";
  statusMsg.style.fontSize = "14px";
  statusMsg.style.fontWeight = "600";
  submitBtn.insertAdjacentElement("afterend", statusMsg);
}

if (messageBox && counter) {
  messageBox.addEventListener("input", function () {
    const left = 300 - messageBox.value.length;
    counter.textContent = left + "/300";
  });
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameEmpty = !nameInput || nameInput.value.trim() === "";
    const isEmailEmpty = !emailInput || emailInput.value.trim() === "";
    const isPhoneEmpty = !phoneInput || phoneInput.value.trim() === "";
    const isMsgEmpty = !messageBox || messageBox.value.trim() === "";

    if (isNameEmpty || isEmailEmpty || isPhoneEmpty || isMsgEmpty) {
      if (statusMsg) {
        statusMsg.textContent = "Please complete all fields before submitting.";
        statusMsg.style.color = "#ff6b6b";
      }
      return;
    }

    if (statusMsg) {
      statusMsg.textContent = "✓ Message sent successfully!";
      statusMsg.style.color = "#4ade80";
    }

    form.reset();
    if (counter) {
      counter.textContent = "300/300";
    }
  });
}