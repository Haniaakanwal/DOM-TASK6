var grow = 0 
var h1 = document.querySelector("h1")
var btn = document.querySelector('button')
var bar = document.querySelector('.bar')

btn.addEventListener("click", function(){
        btn.style.pointerEvents = 'none'
    
    var num = 40 + Math.floor(Math.random()*40)
    
    console.log('Your file will be downloaded in',num/10,'seconds');

    var int = setInterval(() => {
        grow++
        h1.innerHTML = grow+'%'
        bar.style.width = grow+'%'
    },num);

    setTimeout(() => {
        clearInterval(int)
         h1.innerHTML = 'Completed'
        btn.innerHTML = 'Downloaded'
        btn.style.opacity = 0.5
    }, num*100);

    
})