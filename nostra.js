var sidenavbar = document.querySelector(".side-navbar")

function shownavbar(){

    sidenavbar.style.left="0%"
}

function closenavbar(){

    sidenavbar.style.left="-60%"
}

let categoriescontainer = document.querySelector(".categories__container")
let categories = document.querySelector(".categories")


categories.addEventListener("click",function(){

    categoriescontainer.style.display="block"

})

let categoriesxmark = document.querySelector(".categories__xmark")

categoriesxmark.addEventListener("click",function(){

    categoriescontainer.style.display="none"
})



