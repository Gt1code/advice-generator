const apiUrl = "https://api.adviceslip.com/advice";
const errMsg = "something went wrong. Please try again";

const adviceId = document.querySelector(".advice");
const adviceContent = document.querySelector(".advice-content");
const shuffleBtn = document.querySelector("#shuffle-btn");

const getAdvice = async () => {
  adviceContent.classList.remove("red");
  adviceId.textContent = "";
  adviceContent.textContent = "fetching...";

  try {
    const advice = await fetch(apiUrl);
    if (!advice.ok) throw new Error(errMsg);

    const response = await advice.json();

    // set content to the fetched advice
    adviceId.textContent = `ADVICE #${response.slip.id}`;
    adviceContent.innerHTML = `<q>${response.slip.advice}</q>`;
  } catch (err) {
    console.error(err);
    adviceId.textContent = "";
    adviceContent.classList.add("red");
    adviceContent.textContent = errMsg;
  }
};

shuffleBtn.addEventListener("click", getAdvice);

// fetch advice on page load/refresh
getAdvice();
