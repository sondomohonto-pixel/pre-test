function showpopup(){
    alert("submited");
};


setInterval(function () {
  document.getElementById("datetime").innerHTML = new Date().toLocaleString();
}, 1000);

