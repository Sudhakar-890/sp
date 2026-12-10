let countDownText = document.querySelector("#countDown");

function countDown(){
    let countDown = 10;

    if(countDown==0){
        countDownText.innerText = "Happy Birthday"
    }
    else{
        countDown-=1
        countDownText.innerText = countDown;
        setTimeout(() => countDown, 1000);
    }
}