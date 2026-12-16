const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const btn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "";
  status.classList.remove("err");
  btn.disabled = true;
  btn.textContent = "Enviando...";

  const data = new FormData(form);

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      status.textContent = "Mensagem enviada! Entraremos em contato em breve.";
      form.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      status.textContent =
        data.errors?.[0]?.message ||
        "Não foi possível enviar. Tente novamente.";
      status.classList.add("err");
    }
  } catch {
    status.textContent =
      "Erro de conexão. Verifique sua internet e tente novamente.";
    status.classList.add("err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Enviar mensagem";
  }
});
