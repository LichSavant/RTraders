document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  const statNumbers = document.querySelectorAll("[data-count]");

  statNumbers.forEach((el) => {
    const target = Number(el.getAttribute("data-count"));
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 80));

    const updateCounter = () => {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString();
      } else {
        el.textContent = current.toLocaleString();
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  });

  const tradeForm = document.getElementById("tradeForm");
  const giveValue = document.getElementById("giveValue");
  const receiveValue = document.getElementById("receiveValue");
  const tradeResult = document.getElementById("tradeResult");

  if (tradeForm && giveValue && receiveValue && tradeResult) {
    tradeForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const give = Number(giveValue.value);
      const receive = Number(receiveValue.value);

      if (isNaN(give) || isNaN(receive)) {
        tradeResult.innerHTML = `<p class="text-red-400">Please enter valid numbers.</p>`;
        return;
      }

      const diff = receive - give;

      if (diff > 0) {
        tradeResult.innerHTML = `<p class="text-green-400 font-semibold">W Trade: +${diff.toLocaleString()} value gained</p>`;
      } else if (diff < 0) {
        tradeResult.innerHTML = `<p class="text-red-400 font-semibold">L Trade: ${diff.toLocaleString()} value difference</p>`;
      } else {
        tradeResult.innerHTML = `<p class="text-yellow-400 font-semibold">Fair Trade: exact same value</p>`;
      }
    });
  }
});