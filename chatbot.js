// chatbot.js
function chat() {
  const input = document.getElementById("userInput").value.toLowerCase();
  let response = "Sorry, I didn't understand. Please contact us.";

  if (input.includes("register")) {
    response = "You can register by filling the form above.";
  } else if (input.includes("support")) {
    response = "We provide basic healthcare guidance and volunteer assistance.";
  } else if (input.includes("volunteer")) {
    response = "Anyone above 18 with willingness to help can volunteer.";
  }

  document.getElementById("botResponse").innerText = response;
}
