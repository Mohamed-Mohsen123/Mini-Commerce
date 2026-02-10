$("form").submit(function (e) {
  e.preventDefault();

  let email = $("#email").val();
  let name = $("#name").val();
  let address = $("#address").val();
  let phone = $("#phone").val();

  Customer.loadFromStorage();

  if (!Customer.addCustomer(email, name, phone, address)) {
    $(".error").text("This email has already been registered");
  } else {
    localStorage.setItem("currentUser", email);
    window.location.href = "./market.html";
  }
});
