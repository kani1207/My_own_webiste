document.getElementById("shopBtn").addEventListener("click", function () {
  window.scrollTo({
    top: document.querySelector(".products").offsetTop,
    behavior:
     "smooth"
  });
});
