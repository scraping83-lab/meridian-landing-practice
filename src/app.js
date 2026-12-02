// Contact form handling and the monthly price note.
import { monthlyPrice } from "./pricing.js";

const form = document.querySelector("#contact-form");
const status = document.querySelector("#contact-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(form).get("email");
  status.textContent = `Thanks, we will write to ${email} within one business day.`;
  form.reset();
});

for (const plan of document.querySelectorAll(".plan")) {
  const name = plan.dataset.plan;
  const note = document.createElement("p");
  note.className = "price-note";
  note.textContent = `Billed monthly at $${monthlyPrice(name)}. Cancel any time.`;
  plan.append(note);
}
