//get elements from html
let sentence= document.getElementById("sentence");
let sentcount= document.getElementById("sent-count");
let execute= document.getElementById("Execute");

execute.addEventListener("click", function(event) {
    event.preventDefault()
    let text= sentence.value;
    let splitted= text.split(" ");
    let count = splitted.length;

    sentcount.value = count; 
    output.innerHTML = text;
});

