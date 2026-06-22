const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchResult = document.getElementById("searchResult");

searchButton.addEventListener("click", async function () {
  const userInput = searchInput.value.trim();

  if (userInput === "") {
    searchResult.textContent = "Please enter a skill to search.";
    return;
  }

  searchResult.textContent = "Searching...";

  try {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(userInput)}`,
    );

    if (!response.ok) {
      throw new Error("No information found.");
    }

    const data = await response.json();

    searchResult.innerHTML = `
            <h3>${data.title}</h3>
            <p>${data.extract || "No description available."}</p>
        `;
  } catch (error) {
    searchResult.textContent =
      "Sorry, I couldn't find information about that skill.";
  }
});
