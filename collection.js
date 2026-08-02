import {products} from "./product.js";


var offerBar = document.querySelector(".offer-bar")

document.getElementById("offer-close").addEventListener("click",

function(){
    offerBar.style.display="none"
}
)

var sideNavMenu=document.querySelector(".navbar-menu-toggle")
var sidenavbar = document.querySelector(".side-navbar")
sideNavMenu.addEventListener("click",function(){
   
    sidenavbar.style.marginLeft="0px"
})

document.getElementById("side-navbar-close").addEventListener("click",()=>{
    document.querySelector(".side-navbar").style.marginLeft = "-60%"
})


    
   



var container=document.querySelector(".products")
products.forEach((product)=>{
    var createItem = document.createElement("div")
    createItem.classList.add("product")
    createItem.innerHTML=` <img style="width: 20vw;" src="${product.src}">
    <h1>${product.name}</h1>
    <p>₹${product.price}</p>
    <tags style="visibility:hidden;">${product.tags}</tags>`

    container.append(createItem)
})

var filterList =[]
var tags = document.getElementsByName("tags")
console.log(tags)

tags.forEach((tag)=>{
    tag.addEventListener("change",(e)=>{

        if(e.target.checked)
        {
        filterList.push(e.target.value)
        console.log(filterList)
        update()
        
        }
        else{
            filterList = filterList.filter(item => item !== e.target.value);
            update()

        }

        
       
    })
})

var searchInput = document.getElementById("searchInput")
var resultCount = document.getElementById("result-count")

searchInput.addEventListener("keyup",function(){
    update()
})

function update()
{
    var searchTerm = searchInput.value.trim().toLowerCase()
    var visibleCount = 0

    var productList = document.querySelectorAll(".product")
    for(var i=0;i<productList.length;i++){
        var tagCheck = false
        var product=productList[i]
        var temp=product.querySelector("tags").innerHTML
        var productName = product.querySelector("h1").innerHTML.toLowerCase()

        const tempFilterArray = temp.split(',');

        if(filterList.length===0){
            tagCheck = true
        } else {
            filterList.forEach((j)=>{
                tempFilterArray.forEach((k)=>{
                    if(j===k)
                    {
                        tagCheck=true
                    }
                })
            })
        }

        var searchCheck = searchTerm==="" || productName.indexOf(searchTerm) > -1

        if(tagCheck && searchCheck)
        {
            product.style.display="block"
            visibleCount++
        }
        else{
            product.style.display="none"
        }

    };

    if(resultCount){
        resultCount.textContent = visibleCount + (visibleCount===1 ? " item found" : " items found")
    }
}

update()