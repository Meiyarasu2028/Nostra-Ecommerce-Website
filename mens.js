

var search = document.getElementById("search")
var container = document.querySelector(".mens_collections")
var productlist = container.querySelectorAll("div")


search.addEventListener("keyup",function(){

    var enterValue = event.target.value.toUpperCase()

    for(count=0;count<productlist.length;count=count+1){

        var productname = productlist[count].querySelector("p").textContent

        if(productname.toUpperCase().indexOf(enterValue)<0){

            productlist[count].style.display="none"
        }

        else{
            productlist[count].style.display="block"
        }


    }
})