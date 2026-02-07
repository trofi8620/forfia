
document.addEventListener('DOMContentLoaded', () => {

var button = document.getElementById("but");
var container = document.getElementById("ps");
var attributes = ["Your eyes", "Your smile", "Your hair", "Your smell", "Your personality", "Your charm", "Your body", "Your kisses", "Your touch", "I love everything about you!!"]
var i = 0;
var length = attributes.length;
var gallery = document.getElementById("gallery");
button.addEventListener("click", ()=>{
    if(i < length){
    var paragraph = document.createElement('p');
    paragraph.textContent = `${attributes[i]}`
    container.append(paragraph);
    i+=1;
    }
    else if(i == length){
        i+=1;
        gallery.style.display = "grid";
    }
});

 
});