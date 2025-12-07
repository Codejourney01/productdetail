const products=["thumbnail.jpg","compare.webp","aboutproduct.webp","four.webp"];
let quantity=1;
let imagequantity=0;
console.log(imagequantity);


let price=418;

function change()
{       
         imagequantity++;
        if(imagequantity>3)
        {       
               imagequantity=0;
        }
                document.getElementById("thumbnail").src=products[imagequantity];

console.log(imagequantity)

}
function previous() {
    const img = document.getElementById("thumbnail");

    if (imagequantity <= 0) {
        imagequantity = products.length;
    }

    imagequantity--;

    img.src = products[imagequantity];
    img.classList.add("fade");  
   

    console.log(imagequantity);
}





function applied(){
        apply();
}

function addtocart()
{
        document.getElementById("added").style.display="flex";

        setTimeout(()=>{
        document.getElementById("added").style.display="none";

        },1500)
}





function apply()
{
        document.getElementById("coupon").style="animation:none";
        document.getElementById("font").innerHTML="Coupon Applied";
        document.getElementById("btn").style.display="none";
        document.getElementById("price").innerHTML=price;

        setTimeout(()=>{
        document.getElementById("coupon").style="display:none";

        },1000)
}













function slideone()
{
        document.getElementById("thumbnail").src="thumbnail.jpg";

}
function slidetwo()
{
        document.getElementById("thumbnail").src="compare.webp";
}
function slidethree()
{
        document.getElementById("thumbnail").src="aboutproduct.webp";
    
}
function slidefour()
{
        document.getElementById("thumbnail").src="four.webp";

}

function increase(){
        quantity++;
        document.getElementById("quantity").innerHTML=quantity;
}
function decrease(){
      
        document.getElementById("quantity").innerHTML=quantity;
        if(quantity>0){
                  quantity--;
        }
}

