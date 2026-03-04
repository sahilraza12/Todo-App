let div = document.querySelector(".abcd");

div.addEventListener("mouseover", function() {
  div.style.backgroundColor = "red";
});

div.addEventListener("mouseout", function() {
  div.style.backgroundColor = "olive";
});