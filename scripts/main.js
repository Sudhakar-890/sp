import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1/+esm";
import {renderCountdownBox} from "./birthday walkthrough.js";

// Birthday date: 27 December 2026
// let birthday = dayjs("2026-12-27 00:00:00").valueOf();

// test date
let birthday = dayjs().add(20,"second").valueOf();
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
        document.getElementById("message").innerText = "The World Got Brighter Today. Happy Birthday, Queen!😘\nHappy Birthday! My darll 🤞😉💖\nHappy Birthday! My Chelllooo 🫂🤗";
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

