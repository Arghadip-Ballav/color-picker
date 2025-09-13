let button=document.querySelector("button");

button.addEventListener("click",function(){
    let colors=getcolor();
    let h2=document.querySelector("h2");
    h2.innerText=colors;
    let div=document.querySelector("div");
    div.style.backgroundColor=colors;
});

function getcolor(){
    let r=Math.floor(Math.random()*255);
     let g=Math.floor(Math.random()*255);
      let b=Math.floor(Math.random()*255);
      let color=`rgb(${r}, ${g},${b})`;
      return color;
}