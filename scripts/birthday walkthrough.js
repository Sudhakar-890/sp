export function renderCountdownBox(){
    const countDownContainer = document.querySelector(".countdownContainer");
    const countDownChildren = countDownContainer.children;
    console.log(countDownChildren);
    for(let i = 0;i<countDownChildren.length;i++){
        countDownChildren[i].classList.add("opacityTransition");
    }
    document.querySelector(".container").style.height = "340px";
}