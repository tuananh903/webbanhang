document.getElementById("khung").addEventListener("submit", function(event) {
    event.preventDefault();
  
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
  
    var Email = /^[^\s@]+@gmail\.com$/;
    if (!Email.test(email)) {
        showMessage("Email phải có dạng ...@gmail.com ");
        return;
    }

    if (password.length < 6){
      showMessage("Mật khẩu phải có từ 6 ký tự trở lên");
      return;
    }

    alert("Đăng ký thành công!");
    document.getElementById("khung").reset();
    showMessage("");

  });
  
  function showMessage(message) {
    var messageElement = document.getElementById("message");
    messageElement.textContent = message;
  }
  
  