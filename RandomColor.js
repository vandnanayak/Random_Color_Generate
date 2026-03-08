let btn = document.querySelector('button')
let box = document.querySelector('#box1')

btn.addEventListener('click',function(){
    let c1 = Math.floor (Math.random()*255);
    let c2 = Math.floor (Math.random()*255);
    let c3 = Math.floor (Math.random()*255);
    
    box.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
})