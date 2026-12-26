let delay = (ms = 1000) =>{
  return new Promise(resolve=>{
    setTimeout(resolve,ms)
  });
}

export async function letter(container){
  const body = document.querySelector("body");
  body.style.background = "rgb(243, 18, 18)";
  console.log("letter reached");
  container.style.display = "none";
  body.innerHTML += `<div class="blankLetter">💌</div>`;
  const blankLetter = document.querySelector(".blankLetter");
  blankLetter.style.animation = "zoomingOut 2s ease-in 1";
  await delay(2000);
  blankLetter.style.animation = "clickHere 1s ease-in-out infinite alternate";
  blankLetter.addEventListener("click",()=>openLetter(blankLetter),{once:true});
}

async function openLetter(blankLetter){
  document.querySelector("audio").play();
  blankLetter.style.animation = "none";
  blankLetter.innerText = "";
  blankLetter.classList.replace("blankLetter","whiteBoard");
  const whiteBoard = document.querySelector(".whiteBoard");
  whiteBoard.style.animation = "openWhiteBoard 1s ease-in";
  
  //typing
  await delay(1200);
  let para = document.createElement("p");
  whiteBoard.appendChild(para);
  const text = "Happy Birthday en pattu Akil Preethi! 💖🎂 26/05/2026 namma love propose pannathula irunthu en 2026 full-aa unforgettable-aa maari pochu. Un precious love-ku romba thanks chlm 🥰 Nee en life-la vantha apram ovvoru naalum special-aa irukku. Un kanavugal ellam seekiram niraiveranum, eppovum sirichite iru bujji ✨ I'm always proud of you, darling! 💕";
  para = document.querySelector(".whiteBoard p");
  for(let i of text.split(" ")){
    let span = document.createElement("span");
    span.textContent = i + " ";
    span.classList.add("enterAnimation");
    para.appendChild(span);
    await delay(750);
  }
  whiteBoard.innerHTML = "";
  console.log("text ended");
  
  //after Text
  whiteBoard.style.animation = "minimizeLetter 2s ease-in";
  await delay(2000);
  whiteBoard.style.display = "none";
  enterImageGallery();
}

async function enterImageGallery(){
  
 let overlay = document.querySelector('.overlay');
 overlay.style.opacity = "1";
 document.querySelector("body").style.background = "black";
 overlay.innerHTML=
 `
    <section id="overlaySection">
    <div class="top">
     <div class="topSlide">
      <div><img src="./assets/image/1.jpg"></div>
      <div><img src="./assets/image/2.jpg"></div>
      <div><img src="./assets/image/9.jpg"></div>
      <div><img src="./assets/image/4.jpg"></div>
      <div><img src="./assets/image/5.jpg"></div>
            <div><img src="./assets/image/11.jpg"></div>
      <div><img src="./assets/image/12.jpg"></div>
      <div><img src="./assets/image/19.jpg"></div>
      <div><img src="./assets/image/14.jpg"></div>
      <div><img src="./assets/image/15.jpg"></div>
      <!--copy-->
      <div><img src="./assets/image/1.jpg"></div>
      <div><img src="./assets/image/2.jpg"></div>
      <div><img src="./assets/image/9.jpg"></div>
      <div><img src="./assets/image/4.jpg"></div>
      <div><img src="./assets/image/5.jpg"></div>
      
      <div><img src="./assets/image/11.jpg"></div>
      <div><img src="./assets/image/12.jpg"></div>
      <div><img src="./assets/image/19.jpg"></div>
      <div><img src="./assets/image/14.jpg"></div>
      <div><img src="./assets/image/15.jpg"></div>
     </div>
    </div>
    <div class="middle">
     <div class="mainImg">
      <img src="./assets/image/6.jpg">
     </div>
    </div>
    
    <div class="bottom">
     <div class="bottomSlide">
     <div><img src="./assets/image/16.jpg"></div>
      <div><img src="./assets/image/17.jpg"></div>
      <div><img src="./assets/image/18.jpg"></div>
      <div><img src="./assets/image/13.jpg"></div>
      <div><img src="./assets/image/10.jpg"></div>
      
      <div><img src="./assets/image/6.jpg"></div>
      <div><img src="./assets/image/7.jpg"></div>
      <div><img src="./assets/image/8.jpg"></div>
      <div><img src="./assets/image/3.jpg"></div>
      <div><img src="./assets/image/10.jpg"></div>
      <!--copy-->
      <div><img src="./assets/image/6.jpg"></div>
      <div><img src="./assets/image/7.jpg"></div>
      <div><img src="./assets/image/8.jpg"></div>
      <div><img src="./assets/image/3.jpg"></div>
      <div><img src="./assets/image/11.jpg"></div>
      
      <div><img src="./assets/image/16.jpg"></div>
      <div><img src="./assets/image/17.jpg"></div>
      <div><img src="./assets/image/18.jpg"></div>
      <div><img src="./assets/image/13.jpg"></div>
      <div><img src="./assets/image/11.jpg"></div>
    </div>
    </div>
  </section>
 `;

 const mainImg = document.querySelector(".mainImg img")
 for(let i=1;i<=10;i++){
  mainImg.src = `./assets/image/${i}.jpg`;
  await delay(5000);
  if(i==10){
    i=1;
  }
 }
}