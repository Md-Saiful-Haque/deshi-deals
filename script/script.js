
function getElement(id) {
    const element = document.getElementById(id)
    return element;
}

// traverse technique(classname name diya sobgulo k dhorbo)
const cartBtn = document.getElementsByClassName("cart-btn");
for (const btn of cartBtn) {
    btn.addEventListener("click", function () {
        const productImg = btn.parentNode.parentNode.parentNode.children[0].children[0].src;
        console.log(productImg)

        const productName = btn.parentNode.parentNode.children[1].innerText;

        const price = btn.parentNode.parentNode.children[2].children[0].innerText;

        const totalPrice = getElement("total-price").innerText;

        const newPrice = Number(totalPrice) + Number(price);
        getElement("total-price").innerText = newPrice;

        const cartContainer = getElement("cart-container")
        const newCart = document.createElement("div")
        newCart.innerHTML = `
        <div class="bg-gray-200 rounded-xl flex justify-between p-4">
               <img src="${productImg}" alt="" class="w-10" />
                 <div class="">                   
                 <h2 class="font-bold">${productName}</h2>                   
                 <h2 class="">${price} Tk</h2>
                 </div>
           </div>
        `
        cartContainer.append(newCart);

    })
}