export default function loadHome() {
  const content = document.getElementById("content");
  content.textContent = "";

  const homeDiv = document.createElement("div");

  const headline = document.createElement("h1");
  headline.textContent = "Welcome to Sushi Heaven 🍣";

  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1553621042-f6e147245754";
  image.alt = "Delicious sushi";

  const description = document.createElement("p");
  description.textContent = "The best sushi in town! Fresh, authentic, and made with love.";

  homeDiv.appendChild(headline);
  homeDiv.appendChild(image);
  homeDiv.appendChild(description);

  content.appendChild(homeDiv);
}
