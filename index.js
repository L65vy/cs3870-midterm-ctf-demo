const PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

async function loadChallenges() {
  try {
    const response = await fetch('assets/data.json');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    const container = document.getElementById('challenge-container');
    if (!container) return;

    data.challenges.forEach(challenge => {
      const col = document.createElement('div');
      col.className = 'col-md-6 col-lg-4 mb-4';

      const card = document.createElement('div');
      card.className = 'card shadow-sm';

      const img = document.createElement('img');
      img.className = 'card-img-top';
      img.alt = challenge.title;

      // Behavior:
      // - If challenge.hidden is true -> show placeholder but PRELOAD the real image (so it's downloaded)
      // - Otherwise -> show the real image
      if (challenge.hidden) {
        img.src = PLACEHOLDER;
        img.setAttribute('data-real-src', challenge.image);
        img.title = "Image hidden; inspect network/sources to find it";

        // Preload the actual image so it appears in DevTools (Network/Sources),
        // but don't attach it to DOM (so users have to use inspect element to find image).
        const preload = new Image();
        preload.src = challenge.image;
    
      } else {
        // show the real image visibly
        img.src = challenge.image;
        img.setAttribute('data-real-src', challenge.image);
      }

      const cardBody = document.createElement('div');
      cardBody.className = 'card-body text-center';

      const h5 = document.createElement('h5');
      h5.className = 'card-title';
      h5.textContent = challenge.title;

      const p = document.createElement('p');
      p.className = 'card-text';
      p.textContent = challenge.description;

      const input = document.createElement('input');
      input.type = 'text';
      input.id = `answer-${challenge.id}`;
      input.className = 'form-control mb-2';
      input.placeholder = 'Enter answer';

      const btn = document.createElement('button');
      btn.className = 'btn btn-primary';
      btn.textContent = 'Submit';
      btn.addEventListener('click', () => checkAnswer(challenge.id, challenge.answer));

      cardBody.appendChild(h5);
      cardBody.appendChild(p);
      cardBody.appendChild(input);
      cardBody.appendChild(btn);

      card.appendChild(img);
      card.appendChild(cardBody);
      col.appendChild(card);

      container.appendChild(col);
    });
  } catch (err) {
    console.error("Error loading challenges:", err);
    const container = document.getElementById('challenge-container');
    if (container) container.innerHTML = "<p>Could not load challenges. If you're opening the file directly, run a local server (e.g. `python -m http.server`).</p>";
  }
}

function checkAnswer(id, correctAnswer) {
  const raw = document.getElementById(`answer-${id}`);
  const inputVal = raw ? raw.value.trim().toLowerCase() : "";
  if (inputVal === (correctAnswer || '').toLowerCase()) {
    alert("✅ Correct! Great job.");
  } else {
    alert("❌ Incorrect, try again!");
  }
}

(function highlightNav() {
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  navLinks.forEach(link => {
    try {
      const linkPath = new URL(link.href, window.location.origin).pathname;
      if (linkPath.endsWith(window.location.pathname.replace(/^\/+/, ''))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    } catch (e) { /* ignore */ }
  });
})();

if (window.location.pathname.includes("challenges.html")) {
  document.addEventListener('DOMContentLoaded', loadChallenges);
}
