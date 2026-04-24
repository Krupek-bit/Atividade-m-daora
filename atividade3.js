function adicionarItem() {
      const input = document.getElementById("entrada");
      const texto = input.value.trim();

      if (texto === "") return;

      const li = document.createElement("li");

      li.textContent = texto;

      document.getElementById("lista").appendChild(li);

      input.value = "";
    }
