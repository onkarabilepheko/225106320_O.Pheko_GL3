//get elements from the html//

let item= document.getElementById("item");
let add= document.getElementById("add");
let remove= document.getElementById("remove");
let list= document.getElementById("list")

add.addEventListener("click", function(event) {
    event.preventDefault()

    let text = item.value.toLowerCase(); // get what user typed//

    if (text) {
  
        list.innerHTML += "<li>" + text + "</li>";  // add the whole phrase as one list//
        item.value = "";
    }
    

});

remove.addEventListener("click", function() {
    let text = item.value.toLowerCase();
    let items = list.getElementsByTagName("li");
    let newHTML = "";

    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase() !== text) {
        newHTML += "<li>" + items[i].textContent + "</li>";
        }
    }

    list.innerHTML = newHTML;
    item.value = "";
   
});

