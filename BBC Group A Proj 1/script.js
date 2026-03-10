document.title = "Explore Uganda Tourism";

setTimeout(function(){
document.title = "Discover Amazing Wildlife";
},3000);
 
function changeBackground(){
    document.body.style.backgroundColor = "blue";

}

let park = document.getElementById("parkimage");
park.onclick = function() {
    alert("welcome to murchison falls national park!");
};

// let sub = document.getElementById("subt");
// Subt.onclick = function() {
//     alert("Your Form Has Been Submitted");
// };

// let park = document.getElementById("parkImage");
// park.onclick = function() {
//     park.style.width ="200px";
// };