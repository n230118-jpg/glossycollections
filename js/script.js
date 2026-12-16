console.log("javascript connected successfully");

let cart=[];
const buttons=
document.querySelectorAll(".add-to-cart");
buttons.forEach(function(button){
    button.addEventListener("click",function(){
        let product=button.parentElement;
        let productName=product.querySelector("h3").innerText;
        let productPrice=product.querySelector("h4").innerText;
        cart.push({
            name: productName,
            price:productPrice
        });
        alert(productName+"added to cart!");
        console.log(cart);
    });

});
const music=document.getElementById("bgMusic");
const button =document.getElementById("musicButton");
function togglemusic(){
    if(music.paused){
        music.play()
        .then(()=>{
            button.innerHTML="🔊pause Music";
        })
        .catch(error =>{
            alert("audio coudn't play");
            console.log(error);
        });
        
    }else{
        music.pause();
        button.innerHTML="🔇play Music";
  
    }
}
