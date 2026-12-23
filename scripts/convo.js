let delay = (ms = 1000) =>{
  return new Promise(resolve=>{
    setTimeout(resolve,ms)
  });
}

export async function letter(container){
  const body = document.querySelector("body");
  body.style.background = "rgb(243, 18, 18)";
  console.log("letter reached");
  body.innerHTML = `<div class="blankLetter">💌</div>`;
  const blankLetter = document.querySelector(".blankLetter");
  blankLetter.style.animation = "zoomingOut 2s ease-in 1";
  await delay(2000);
  blankLetter.style.animation = "clickHere 1s ease-in-out infinite alternate";
  blankLetter.addEventListener("click",()=>openLetter(blankLetter));
}

function openLetter(blankLetter){
  blankLetter.style.animation = "none";
  
}