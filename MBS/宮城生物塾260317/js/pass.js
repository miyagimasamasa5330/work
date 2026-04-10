    window.addEventListener("load", () => {
      const password = "masanori";
      const input = window.prompt("パスワードを入力してください");

      if (input === password) {
        document.body.style.display = "block";
      } else {
        alert("パスワードが違います");
        document.body.innerHTML = "";
      }
    });