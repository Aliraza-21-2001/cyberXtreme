  const taglines = [
    "Unlimited Possibilities.",
    "Unlimited Speed.",
    "Experience Lightning Fast Internet.",
    "Stay Connected Anytime, Anywhere."
  ];

  let taglineIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const speed = 100;
  const delayBetween = 1500;

  function typeEffect() {
    const currentText = taglines[taglineIndex];
    const typewriter = document.getElementById("typewriter");

    if (!isDeleting) {
      typewriter.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, delayBetween);
        return;
      }
    } else {
      typewriter.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        taglineIndex = (taglineIndex + 1) % taglines.length; // next tagline
      }
    }

    const typingSpeed = isDeleting ? speed / 2 : speed;
    setTimeout(typeEffect, typingSpeed);
  }

  window.onload = typeEffect;