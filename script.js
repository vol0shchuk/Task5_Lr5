function initCaptcha(divId, digitsCount) {
    const container = document.getElementById(divId);

    const wrapper = document.createElement("div");
    wrapper.id = "captchaWrapper";

    const captchaArea = document.createElement("div");
    captchaArea.id = "captchaArea";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "captchaInput";
    input.placeholder = "Введіть число";

    const btn = document.createElement("button");
    btn.textContent = "Перевірити";

    const resultMsg = document.createElement("div");
    resultMsg.id = "resultMsg";

    wrapper.appendChild(captchaArea);
    wrapper.appendChild(input);
    wrapper.appendChild(btn);
    wrapper.appendChild(resultMsg);
    container.appendChild(wrapper);

    function generateCaptcha() {
        captchaArea.innerHTML = "";
        let captchaNumber = "";

        for (let i = 0; i < digitsCount; i++) {
            const digit = Math.floor(Math.random() * 10).toString();
            captchaNumber += digit;

            const span = document.createElement("span");
            span.className = "captchaDigit";
            span.textContent = digit;
            captchaArea.appendChild(span);
        }

        return captchaNumber;
    }

    let currentCaptcha = generateCaptcha();

    btn.onclick = function () {
        if (input.value === currentCaptcha) {
            resultMsg.textContent = "Вірно!";
            resultMsg.style.color = "green";
        } else {
            resultMsg.textContent = "Невірно, спробуйте ще.";
            resultMsg.style.color = "red";
        }
    };
}

initCaptcha("captchaContainer", 2);
