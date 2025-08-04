var products = [
    {name: "White Chair", headline: "Soft like cloud", price: "15,000", image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hhaXJ8ZW58MHx8MHx8fDA%3D"},
    {name: "Blue Chair", headline: "Morder day look", price: "16,000", image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGNoYWlyfGVufDB8fDB8fHww"},
    {name: "Traditional Chair", headline: "Old vibes", price: "17,000", image: "https://plus.unsplash.com/premium_photo-1704686579466-7792fa8dc063?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGNoYWlyfGVufDB8fDB8fHww"},
];

var popular = [
    {name: "Pink chair", headline: "Cute chair", price: "16,000", image: "https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGNoYWlyfGVufDB8fDB8fHww"},
    {name: "Yellow Chair", headline: "Aesthetic moder look", price: "18,000", image: "https://images.unsplash.com/photo-1520940115356-52e16be4351a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNoYWlyfGVufDB8fDB8fHww"},
    {name: "Black Chair", headline: "Stylish Chair", price: "20,000", image: "https://images.unsplash.com/photo-1574189555774-7cbcd66d0fcb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGNoYWlyfGVufDB8fDB8fHww"},
];

var cart = [];

function addProduct(){
var clutter = "";
products.forEach(function(product, index){
    clutter +=` <div class="product w-fit rounded-xl p-2 bg-white">
                <div class="image w-[14rem] h-[13rem] bg-zinc-200 rounded-xl overflow-hidden">
                <img class="w-full h-full object-cover" src="${product.image}" />
                </div>
                <div class="data w-full px-2 py-5">
                    <h1 class="font-semibold text-xl leading-none tracking-tight">${product.name}</h1>
                    <div class="flex justify-between w-full items-center mt-2">
                        <div class="w-1/2">
                            <h3 class="font-semibold opacity-20">${product.headline}</h3>
                            <h4 class="font-semibold mt-2">&#8377;${product.price}</h4>
                        </div>
                        <button data-index="${index}" class="add w-10 h-10 rounded-full shader text-yellow-400"><i data-index"${index}"
                                class="add ri-add-line"></i></button>
                    </div>
                </div>
            </div>`;  
})

document.querySelector(".products").innerHTML = clutter;
}

function addPopularProducts(){
    var clutter = "";
    popular.forEach(function(product){
        clutter +=` <div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
                    <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
                        <img class="w-full h-full object-cover"
                            src="${product.image}"
                            alt="">
                    </div>
                    <div class="data py-2 w-full">
                        <h1 class="leading-none font-semibold">${product.name}</h1>
                        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${product.headline}</h4>
                        <h4 class="mt-3 font-semibold text-zinc-500">&#8377;${product.price}</h4>
                    </div>
                </div>`

    });
    document.querySelector(".populars").innerHTML = clutter;
}

function addToCart(){
    document.querySelector(".products")
    .addEventListener("click", function(details){
        if(details.target.classList.contains('add'));
        cart.push(products[details.target.dataset.index])
    })
}

function showCart(){
    document.querySelector(".carticon")
    .addEventListener("click", function(){
        document.querySelector(".cartexpnd").style.display = "block";
        var clutter = "";
        cart.forEach(function(prod, index){
            clutter += `<div class="flex gap-2 bg-white p-2 rounded-lg">
            <div class="w-10 h-10 flex-shrink-0 rounded-lg bg-red-500">
            <img src="${prod.image}"/>
            </div>
            <div>
                <h3 class="font-semibold">${prod.name}</h3>
                <h5 class="text-sm font-semibold opacity-80">${prod.price}</h5>
            </div>
         </div>`;
        })
        document.querySelector(".cartexpnd")
        .innerHTML = clutter;
    })
}

showCart();
addToCart();
addPopularProducts();
addProduct();