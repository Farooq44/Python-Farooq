// function btn(){
//     document.getElementById("godown").style.color="red";
// }

const button = document.getElementById("btn-1");
const arrow = document.getElementById("arrow");
const div_knmr = document.getElementById("know_more");
const arrow_rtar = document.getElementById("rtar");

button.addEventListener("mouseover", () => {
  arrow.style.color = "#ec4646";
});

button.addEventListener("mouseout", () => {
  arrow.style.color = " #51c2d5";
});

div_knmr.addEventListener("mouseover", () => {
  arrow_rtar.style.transform = "translateX(5px)";
});

div_knmr.addEventListener("mouseout", () => {
  arrow_rtar.style.transform = "translateX(-0.5em)";
});
