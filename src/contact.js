export default function loadContact() {
  const content = document.getElementById("content");
  content.textContent = "";

  const contactDiv = document.createElement("div");

  const headline = document.createElement("h1");
  headline.textContent = "Contact Us";

  const location = document.createElement("p");
  location.textContent = "📍 123 Sushi Street, Tokyo";

  const phone = document.createElement("p");
  phone.textContent = "📞 +1 234 567 890";

  const email = document.createElement("p");
  email.textContent = "✉️ info@sushiheaven.com";

  contactDiv.appendChild(headline);
  contactDiv.appendChild(location);
  contactDiv.appendChild(phone);
  contactDiv.appendChild(email);

  content.appendChild(contactDiv);
}
