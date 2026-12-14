let countDownText = document.querySelector("#countDown");
console.log("iam js")
let countDown = 10;
function countDownFunc(){
    
    if(countDown==0){
        countDownText.innerText = "Happy Birthday"
    }
    else{
        countDown-=1
        console.log(countDownText);
        countDownText.innerText = countDown;
    }
    
}
setInterval(()=>countDownFunc(),1000);
