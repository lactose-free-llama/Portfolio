let wheel = document.querySelector('.wheel');
let spinBtn = document.querySelector('.spinButton');
let value = Math.ceil(Math.random() * 3600);
spinBtn.onclick = function(){
    wheel.computedStyleMap.transform = "rotate(" + value +" deg)";
    value += Math.ceil(Math.random() * 3600);
}