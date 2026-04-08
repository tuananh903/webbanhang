
document.getElementById("khung").addEventListener("submit", function(event) {
  event.preventDefault();

  var email = document.getElementById("email").value;
  var phonenumber = document.getElementById("phone-number").value;
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirm-password").value;

  var Email = /^[^\s@]+@gmail\.com$/;
  if (!Email.test(email)) {
        showMessage("Email phải có dạng ...@gmail.com ");
        return;
  }

  if (!phonenumber.startsWith("0")) {
      showMessage("Số điện thoại phải bắt đầu bằng số 0.");
      return;
  }

  if (phonenumber.length !== 10) {  
      showMessage("Số điện thoại phải có độ dài 10 số.");
      return;
  }

  if (password.length < 6){
      showMessage("Mật khẩu phải có từ 6 ký tự trở lên");
      return;
  }

  if (password !== confirmPassword) {
      showMessage("Mật khẩu không khớp. Vui lòng kiểm tra lại.");
      return;
  }

  alert("Đăng ký thành công!");
  document.getElementById("khung").reset();
  showMessage("");

});

function showMessage(message) {
  var thongbao = document.getElementById("message");
  thongbao.textContent = message;
}

