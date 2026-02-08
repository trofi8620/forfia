
document.addEventListener('DOMContentLoaded', () => {

var button = document.getElementById("but");
var container = document.getElementById("ps");
var attributes = ["Your eyes", "Your smile", "Your hair", "Your smell", "Your personality", "Your charm", "Your body", "Your kisses", "Your touch", "Your voice", 
    "The way you tap against the steering wheel to your favorite song", "The way you put your hands through your hair", 
    
    "I love everything about you!!", "Happy Valentines Day :3"]
var i = 0;
var length = attributes.length;
var gallery = document.getElementById("gallery");
button.addEventListener("click", ()=>{
    if(i < length){
    var paragraph = document.createElement('p');
    paragraph.textContent = `${attributes[i]}`
    paragraph.style.opacity = '0'; 
        paragraph.style.transition = 'opacity 0.5s ease-in';
    container.append(paragraph);
     setTimeout(() => {
            paragraph.style.opacity = '1';
        }, 10)
    i+=1;
    }
});

 
});