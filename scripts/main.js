import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1/+esm";
import {renderCountdownBox} from "./birthday walkthrough.js";

// Birthday date: 27 December 2026
// let birthday = dayjs("2026-12-27 00:00:00").valueOf();

// test date
let birthday = dayjs().add(1,"second").valueOf();
// console.log(birthday)
let countdownFunc = '';
function updateCountdown() {

    const now = dayjs().valueOf();
    // console.log(now)
    // const difference = birthday.diff(now);
    const difference = birthday - now; 

    // console.log("difference : ",difference)
    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        clearInterval(countdownFunc);
        // console.log("if block")
        setTimeout(NextBirthdayCountdown, 86400000); //86400000
        birthday = dayjs(birthday).add(1,"year");
        renderCountdownBox();
        const message = document.getElementById("message");
        message.innerHTML = `<p>The World Got Brighter Today.<br> Happy Birthday, Queen!😘<br>Happy Birthday! My darll 🤞😉💖<br>Happy Birthday! My Chelllooo 🫂🤗</p><span style="color:gold;font-size:1.5rem">My Preethuu Mahh</span> `;
        message.classList.add("birthdayText");
        document.querySelector(".emoji").classList.add("emojiAnimation");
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

    document.getElementById("days").innerText = days.toString().padStart(2,0);
    document.getElementById("hours").innerText = hours.toString().padStart(2,0);
    document.getElementById("minutes").innerText = minutes.toString().padStart(2,0);
    document.getElementById("seconds").innerText = seconds.toString().padStart(2,0);
    return;
}

// Update every second
updateCountdown();
NextBirthdayCountdown();
function NextBirthdayCountdown(){
    countdownFunc = setInterval(updateCountdown, 1000);
}

