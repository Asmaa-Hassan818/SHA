document.getElementById("empty").onclick = function() {
  this.style.display = "none";
  document.getElementById("full").style.display = "block";
};

document.getElementById("full").onclick = function() {
  this.style.display = "none";
  document.getElementById("empty").style.display = "block";
};
