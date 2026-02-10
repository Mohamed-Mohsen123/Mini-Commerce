$("#loginForm").submit(function (e) {
  e.preventDefault();
  let email = $("#email").val();

  Customer.loadFromStorage();
  if (!Customer.emailExists(email)) {
    $(".error").text("This email hasn't been registered before");
  } else {
    localStorage.setItem("currentUser", email);
    window.location.href = "./market.html";
  }
});
