//cart
let cartIcon =document.querySelector('#cart-icon')
let cart =document.querySelector('.cart')
let closeCart = document.querySelector('#close-cart')
//dong mo carrt
cartIcon.onclick =() =>{
    cart.classList.add("active");
}
closeCart.onclick =() =>{
    cart.classList.remove("active");
}
//cart woking js
if(document.readyState=='loading')
{
    document.addEventListener('DOMContentLoaded',ready);
}
else{
    ready();
}

//making fuction
function ready(){
    var removeCartButtons = document.getElementsByClassName('cart-remove')
    console.log(removeCartButtons)
    for(var i=0; i<removeCartButtons.length;i++)
    {
        var button = removeCartButtons[i]
        button.addEventListener('click', removeCartItem)
    }
    //quatity changes
    var quantityInputs =document.getElementsByClassName("cart-quantity")
    for(var i=0; i<quantityInputs.length;i++)
    {
        var input=quantityInputs[i];
        input.addEventListener('change',quantityChanged);
    }
    // add to carrt
    var addCart =document.getElementsByClassName("add-cart")
    for(var i=0; i<addCart.length;i++)
    {
        var button= addCart[i];
        button.addEventListener("click",addCartClicked);
    }
    var themgiohang = document.getElementsByClassName('add-cart1');
    for (var i = 0; i < themgiohang.length; i++){
        var button = themgiohang[i];
        button.addEventListener('click', themgiohangClicked);
    }

    //buy button work
    document.getElementsByClassName('btn-buy')[0].addEventListener("click",buyButtonClicked);
}
//buy button
function buyButtonClicked()
{
    alert("Bạn đã mua hàng thành công");
    var cartContent =document.getElementsByClassName("cart-content")[0];
    while(cartContent.hasChildNodes())
    {
        cartContent.removeChild(cartContent.firstChild);
    }
    updatetotal();
}
function removeCartItem(even){
    var buttonClicket = even.target;
    buttonClicket.parentElement.remove();
    updatetotal();
}
//quantitychanges
    function quantityChanged(event)
    {
        var input = event.target;
        if (isNaN(input.value)||input.value <=0)
        {
            input.value = 1;
        }
        updatetotal();
    }
//add to carrt
function addCartClicked(even)
{
    var button = even.target;
    var shopProducts= button.parentElement;
    var title = shopProducts.getElementsByClassName("product-title")[0].innerText;
    var price = shopProducts.getElementsByClassName("price")[0].innerText;
    var productImg = shopProducts.getElementsByClassName("product-img")[0].src;
    addProductToCart(title,price,productImg);
    updatetotal();
}
function themgiohangClicked(even)
{
    var button = even.target;
    var shopProducts = button.parentElement;
    var title = shopProducts.getElementsByClassName("product-title")[0].innerText;
    var price = shopProducts.getElementsByClassName("price")[0].innerText;
    var productImg = shopProducts.getElementsByClassName("product-img1")[0].src;

    addProductToCart(title, price, productImg);
    updatetotal();
}


function addProductToCart(title,price,productImg)
{
    var cartShopBox = document.createElement("div");
    cartShopBox.classList.add("cart-box");
    var cartItems =document.getElementsByClassName("cart-content")[0];
    var cartItemsNames = cartItems.getElementsByClassName("cart-product-title")
    for(var i=0; i<cartItemsNames.length;i++)
        {
           if(cartItemsNames[i].innerText == title)
           {
            alert("Mặt hàng này đã được bạn thêm vào giỏ hàng");
            return;
           }
        }
var cartBoxContent =`
                <img src="${productImg}" alt="" class="cart-img">
                <div class="detail-box">
                    <div class="cart-product-title">${title}</div>
                    <div class="cart-price">${price}</div>
                    <input type="number" value="1" class="cart-quantity">
                </div>
                <i class='bx bxs-trash-alt cart-remove'></i>
`;
cartShopBox.innerHTML =cartBoxContent;
cartItems.appendChild(cartShopBox);
cartShopBox.getElementsByClassName("cart-remove")[0].addEventListener("click",removeCartItem);
cartShopBox.getElementsByClassName("cart-quantity")[0].addEventListener("change",quantityChanged);
}


    //update total
 function updatetotal(){
    var cartContent = document.getElementsByClassName("cart-content")[0];
    var cartBoxes = cartContent.getElementsByClassName("cart-box");
    var total=0;
    for(var i=0; i<cartBoxes.length;i++)
    {
        var cartBox = cartBoxes[i];
        var priceElement = cartBox.getElementsByClassName("cart-price")[0]; 
        var quantityElement = cartBox.getElementsByClassName("cart-quantity")[0];
        var price = parseFloat(priceElement.innerText.replace("đ",""));
        var quantity = quantityElement.value;
        total = total + price *quantity;
    }
       
        total = Math.round(total * 100) / 100;
        document.getElementsByClassName("total-price")[0].innerText = formatCurrency(total);

}
        function formatCurrency(amount) {
            return amount.toLocaleString("vi-VN", {style: "currency", currency: "VND", minimumFractionDigits: 3});
    
 }
