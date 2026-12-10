
// PERSONALIZED SECRET MESSAGES
console.log("main worked")
const secretMessages = [
  "Princess, your proposal on my birthday was the most beautiful gift I ever received. ❤️",

  "17 May gave me a meeting. 26 May gave me love. 27 May gave me a memory I'll never forget.",

  "SP Net Center will always be special to me because that's where our story began.",

  "Even when you're far away, you are never far from my thoughts.",

  "I know we both have busy lives, but I will keep trying to make time for us.",

  "If I could relive one moment, I would choose the moment our story became ours.",

  "My favourite birthday gift wasn't something I could unwrap. It was you, Princess. 💗",

  "I hope we keep choosing each other, through every distance and every chapter."
];

let secretIndex = 0;

function revealSecret() {
  const message = document.getElementById("secretMessage");
  const heart = document.getElementById("secretHeart");

  message.style.opacity = "0";

  setTimeout(() => {
    message.textContent = secretMessages[secretIndex];
    message.style.opacity = "1";

    secretIndex = (secretIndex + 1) % secretMessages.length;

    heart.textContent = "♥";
  }, 250);
}

// BIRTHDAY COUNTDOWN
function updateCountdown() {
  // Browser's local timezone is used.
  const birthday = new Date(2026, 11, 27, 0, 0, 0);
  const now = new Date();

  const difference = birthday.getTime() - now.getTime();

  const message = document.getElementById(
    "birthdayCountdownMessage"
  );

  if (difference <= 0) {
    document.getElementById("countdown").style.display = "none";

    message.textContent =
      "HAPPY BIRTHDAY, MY PRINCESS! ❤️ Today is all yours!";

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

  message.textContent =
    "Every second brings us closer to your special day. 💕";
}

updateCountdown();
setInterval(updateCountdown, 1000);

// SMOOTH SECRET MESSAGE TRANSITION
document.getElementById("secretMessage").style.transition =
  "opacity .3s ease";
