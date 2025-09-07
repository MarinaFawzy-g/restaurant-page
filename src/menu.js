export default function loadMenu() {
  const content = document.getElementById("content");
  content.textContent = "";

  const menuDiv = document.createElement("div");

  const headline = document.createElement("h1");
  headline.textContent = "Our Menu";

  // 🥢 Item 1
  const sushi1 = document.createElement("div");
  sushi1.classList.add("menu-item");

  const sushi1Name = document.createElement("h3");
  sushi1Name.textContent = "Salmon Nigiri - $8";

  const sushi1Desc = document.createElement("p");
  sushi1Desc.textContent = "Fresh salmon slices over seasoned rice.";

  sushi1.appendChild(sushi1Name);
  sushi1.appendChild(sushi1Desc);

  // 🥢 Item 2
  const sushi2 = document.createElement("div");
  sushi2.classList.add("menu-item");

  const sushi2Name = document.createElement("h3");
  sushi2Name.textContent = "Tuna Roll - $10";

  const sushi2Desc = document.createElement("p");
  sushi2Desc.textContent = "Classic roll with tuna, rice, and seaweed.";

  sushi2.appendChild(sushi2Name);
  sushi2.appendChild(sushi2Desc);

  // 🥢 Item 3
  const sushi3 = document.createElement("div");
  sushi3.classList.add("menu-item");

  const sushi3Name = document.createElement("h3");
  sushi3Name.textContent = "Avocado Maki - $6";

  const sushi3Desc = document.createElement("p");
  sushi3Desc.textContent = "Simple vegetarian roll with avocado and rice.";

  sushi3.appendChild(sushi3Name);
  sushi3.appendChild(sushi3Desc);

  // Append everything
  menuDiv.appendChild(headline);
  menuDiv.appendChild(sushi1);
  menuDiv.appendChild(sushi2);
  menuDiv.appendChild(sushi3);

  content.appendChild(menuDiv);
}
