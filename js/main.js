// var x=document.all
// x[8].style.color="red"

// var x=document.links;

///////////////////////////////
// var x=document.getElementsByTagName("p");
// for(var i=0;i<x.length;i++){
//     x[i].style.color="yellow";
// }

// console.log(x);
/////////////////////////
// var x=document.querySelectorAll(".demo");
// x[5].style.color="green";


/////////////////////////////////////

// var x=document.querySelector("#demo");

// console.log(x.children)
/////////////////////////////////////
// var x=document.querySelector("#user").getAttribute("placeholder")
// var x=console.log(x)
// document.querySelector("#mail").setAttribute("placeholder",x)
// ///////////////////////////////////////////////

// document.querySelector("#demo").onclick=function(){
//     console.log(123);
// }
///////////////////////

// document.querySelector("#demo").addEventListener("submit",getData);

// function getData(event){
//     console.log(123);
//     event.preventDefault();
// }

// ///////////////////////////
// var newElement=document.createElement("h4");

// newElement.setAttribute("id","demo");
// newElement.setAttribute("class","ahmed");
// newElement.innerHTML="hello world!";
// var x=document.querySelector(".test");
// x.insertBefore(newElement,x.children[1]);
// ////////////////////////////////////////////////////////////////////////


// document.querySelector("#red").addEventListener("click",function(){
//     document.getElementById("demo").style.color="red";
// })
// document.querySelector("#blue").addEventListener("click",function(){
//     document.getElementById("demo").style.color="blue";
// })
// document.querySelector("#yellow").addEventListener("click",function(){
//     document.getElementById("demo").style.color="yellow";
// })

///////////////////////////////////////////////////////////////////////////////


document.querySelector("#form").addEventListener("submit",function(event){
    var chore=document.getElementById("chore").value;
    var result=document.getElementById("result");
    
    
    if(chore==""){
        alert("enter date");
        event.preventDefault();
        
    }
    else {
        
        var MyLi=document.createElement("li");
        MyLi.innerHTML=chore;
        result.append(MyLi);
        document.getElementById("chore").value="";
    
        event.preventDefault();
       
    }
    

})



