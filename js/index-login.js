
 $(document).ready(function(){
  $("#form-login").on("submit", function(e){
    e.preventDefault(); // impede de recarregar a página

    let email = $("#email-login").val();
    let password = $("#password-login").val();

    $.post(
      "https://api.exododevs.com/auth/login",
      {
        email,
        password,
      }
    )
    // Sucesso no login
    .done(function(response) {
      localStorage.setItem("token", response.token);
      window.location.href = "/dashboard.html";
    })
      // Falha no login
     .fail(function(xhr) {
      let mensagem = "Erro ao fazer login. Verifique seus dados.";
      
      // Exibe no HTML (precisa ter um <div id="erro-login"></div> no form)
      $("#erro-login").text(mensagem).css("color", "red");
    });
  });
});
