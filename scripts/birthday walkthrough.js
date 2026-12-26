import {letter} from "./convo.js";

export function renderCountdownBox(){
    const countDownContainer = document.querySelector(".countdownContainer");
    const countDownChildren = countDownContainer.children;
    console.log(countDownChildren);
    for(let i = 0;i<countDownChildren.length;i++){
        countDownChildren[i].classList.add("opacityTransition");
    }
    document.querySelector(".container").style.height = "360px";
    setTimeout(getReadyCount,8000); //13000
}

let delay = (ms=1000) =>{
    return new Promise(resolve=>setTimeout(resolve,ms)); /*1000*/
}

async function getReadyCount(){
    let div1 = document.createElement("div");
    div1.classList.add("ready");
    document.body.appendChild(div1);
    div1 = document.querySelector(".ready");
    let boole = false;
    for(let i = 5;i>=0;i--){
        console.log(i)
        await delay();
        div1.innerText = `${i}`;
        console.log(!boole)
        if(!boole){
            div1.classList.add('slidingCount');
            boole = true;
        }
    }
    await delay();
    fullZoom(div1);
}

// zooming the container

async function fullZoom(div1){
    div1.classList.remove("ready");
    div1.style.display = "none";

    // zooming into the container
    const container = document.querySelector(".container");
    container.classList.add("containerZoom");
    const containerChild = container.children;
    for(let i=0;i<containerChild.length;i++){
       containerChild[i].classList.add("childOpacity");
    }
    await delay(2000);
    container.innerHTML = "";
    letter(container);
}