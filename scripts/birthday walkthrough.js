export function renderCountdownBox(){
    const countDownContainer = document.querySelector(".countdownContainer");
    const countDownChildren = countDownContainer.children;
    console.log(countDownChildren);
    for(let i = 0;i<countDownChildren.length;i++){
        countDownChildren[i].classList.add("opacityTransition");
    }
    // countDownContainer.classList.add("containerShrink")
/* 
    console.log(parseInt(getComputedStyle(countDownContainer).getPropertyValue("height")));
    let containerHeight = parseInt(getComputedStyle(countDownContainer).getPropertyValue("height"));
    for(let i = containerHeight;i>=0;i-=10){
        setTimeout(()=>countDownContainer.style.display = "none",3000);
    }
     */

    document.querySelector("#message").style.transform = "translateY(-15%)";
    document.querySelector(".container").classList.add("conatinerShrink");
}