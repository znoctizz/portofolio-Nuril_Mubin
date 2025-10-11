function showMessage() {
    alert("Terus maju, Jangan menyerah!!")
}

var i = 0;
var txt = 'Saya Muhammad Nuril Mubin';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    typeWriter();
}