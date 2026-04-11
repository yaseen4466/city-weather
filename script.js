const weatherForm = document.getElementById("weather-form");
const weatherMessage = document.getElementById("weather-message");

function generateWeatherMessage({ temp, condition, humidity, wind }) {
  const temperature = Number(temp);
  const moisture = Number(humidity);
  const breeze = Number(wind);

  const simpleExplanation =
    temperature >= 35
      ? `الجو اليوم ${condition} وحار بوضوح عند ${temperature}°C ☀️`
      : temperature <= 18
        ? `الجو اليوم ${condition} ومائل للبرودة عند ${temperature}°C 🌥️`
        : `الجو اليوم ${condition} ومعتدل عند ${temperature}°C 🌤️`;

  const goingOutsideAdvice =
    breeze >= 35
      ? "تقدر تطلع، لكن الرياح قوية شوي فخلك منتبه 💨"
      : temperature >= 38
        ? "إذا بتطلع، حاول يكون خروجك خفيف أو في وقت أهدأ من النهار 🕶️"
        : "الأجواء مناسبة للخروج غالبًا إذا عندك مشوار 🚶";

  const whatToWear =
    temperature >= 32
      ? "البس شيء خفيف ومريح، ونظارة شمسية بتفيدك 👕"
      : temperature <= 18
        ? "جاكيت خفيف أو قطعة دافئة بيكونوا مناسبين 🧥"
        : "ملابس يومية مريحة كفاية لليوم 👟";

  const helpfulTip =
    moisture >= 70
      ? "الرطوبة مرتفعة، فاشرب ماء كثير وخلك بمكان فيه تهوية جيدة 💧"
      : breeze >= 35
        ? "ثبت أغراضك الخفيفة إذا كنت خارج البيت لأن الهواء نشيط اليوم 🌬️"
        : "خذ معك ماء بسيط لو ناوي تبقى بره لفترة 🌿";

  return [
    `1. ${simpleExplanation}`,
    `2. ${goingOutsideAdvice}`,
    `3. ${whatToWear}`,
    `4. ${helpfulTip}`,
  ].join("\n");
}

function renderMessage() {
  const formData = new FormData(weatherForm);

  weatherMessage.textContent = generateWeatherMessage({
    temp: formData.get("temp"),
    condition: formData.get("condition"),
    humidity: formData.get("humidity"),
    wind: formData.get("wind"),
  });
}

weatherForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderMessage();
});

renderMessage();
