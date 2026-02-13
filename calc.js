let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");

let string = " ";
let operators = ["=","-","*","/"];
let arr = Array.from(buttons);

arr.forEach(button=>{
    button.addEventListener("click",(e)=>{
       
        if(e.target.innerText === "="){
            try{
                  string = eval(string);
                  input.value = string;
            }
            catch{
                input.validationMessage = "error";
                string = " "
            }
           
        }
        else if(e.target.innerText === "DEL"){
            string = string.substring(0,string.length-1);
            input.value = string;
        }
        else if(e.target.innerText === "AC"){
            string = " ";
            input.value = string;
        }
        else{
            let lastChar = string[string.length-1];
            let currentChar = e.target.innerText;
            if(operators.includes(lastChar) && operators.includes(currentChar)){
              string = string.substring(0,string.length - 1);
              string += currentChar;
              input.value = string;
            }

            else{
                 string+= e.target.innerText;
                 input.value = string;
            }
        }       
    });
});