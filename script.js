// JS sem frameworks: navegação móvel, tema claro/escuro e validação do formulário
document.addEventListener("DOMContentLoaded", () => {
  // Menu responsivo
  const btnMenu = document.getElementById("btnMenu");
  const navList = document.getElementById("navList");
  if (btnMenu && navList){
    btnMenu.addEventListener("click", () => {
      navList.classList.toggle("aberto");
    });
  }

  // Tema claro/escuro (persistência em localStorage)
  const btnTema = document.getElementById("btnTema");
  const root = document.documentElement;
  const TEMA_KEY = "tema";
  const temaSalvo = localStorage.getItem(TEMA_KEY);
  if (temaSalvo) root.setAttribute("data-tema", temaSalvo);

  if (btnTema){
    btnTema.addEventListener("click", () => {
      const atual = root.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
      root.setAttribute("data-tema", atual);
      localStorage.setItem(TEMA_KEY, atual);
    });
  }

  // Validação do formulário de contato + simulação de envio
  const form = document.getElementById("formContato");
  if (form){
    const erroNome = document.getElementById("erroNome");
    const erroEmail = document.getElementById("erroEmail");
    const erroMensagem = document.getElementById("erroMensagem");
    const msgSucesso = document.getElementById("msgSucesso");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Limpa mensagens
      [erroNome, erroEmail, erroMensagem].forEach(el => el.textContent = "");
      if (msgSucesso) { msgSucesso.hidden = true; }

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      let ok = true;

      if (!nome){
        erroNome.textContent = "Preencha seu nome.";
        ok = false;
      }
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email){
        erroEmail.textContent = "Informe seu e-mail.";
        ok = false;
      } else if (!emailValido.test(email)){
        erroEmail.textContent = "E-mail inválido (ex.: usuario@dominio.com).";
        ok = false;
      }
      if (!mensagem){
        erroMensagem.textContent = "Digite uma mensagem.";
        ok = false;
      }

      if (!ok) return;

      // "Envio" simulado
      form.reset();
      if (msgSucesso){
        msgSucesso.hidden = false;
      } else {
        alert("Mensagem enviada com sucesso!");
      }
    });
  }
});
