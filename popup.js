const domainDiv = document.getElementById("domain");
const resultDiv = document.getElementById("result");
const button = document.getElementById("checkBtn");

let currentDomain = "";

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  try {
    const url = new URL(tabs[0].url);
    currentDomain = url.hostname;
    domainDiv.textContent = `Domain: ${currentDomain}`;
  } catch {
    domainDiv.textContent = "Invalid URL";
  }
});

button.addEventListener("click", async () => {
  resultDiv.textContent = "Connecting to server...";

  /*
    NEXT STEP:
    We will call our Node.js backend here
    Example:
    POST /domain-age { domain: currentDomain }
  */

  resultDiv.textContent = "Backend not connected yet";
});
