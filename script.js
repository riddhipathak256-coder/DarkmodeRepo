
const modebtn = document.querySelector("#btn");
let currmode = "light";
     let body = document.querySelector("body");

   modebtn.addEventListener("click",() => {
     if(currmode === "light"){
        currmode = "dark";
        modebtn.innerText = "Turn Off";
         body.classList.add("dark");  
          body.classList.remove("light");
     }
     else{
        currmode = "light";
         modebtn.innerText = "Turn On";
        body.classList.add("light");
          body.classList.remove("dark");
     }
    });