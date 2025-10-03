

$(document).ready(function () {

    //1ª Função de envio do link pro email
    $("#recover-password").on("submit", function (event) {
        event.preventDefault(); // impede o reload 

        let email = $("#forgot-password").val();

        $.ajax({
            url: "https://api.exododevs.com/auth/recover-password",
            type: "POST",
            data: ({ email: email }),
            //sucesso
            success: function () {
                // redireciona só se deu sucesso
                window.location.href = "/thank_you.html";
            },
            //error
            error: function () {
                $("#mensagemErro").text("Erro ao processar sua requisição.").show();
            }
        });
    });

    //2ª  função de redirecionar o link se tiver o token pra alterar a senha 
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");

    // só redireciona se tiver token E não estiver já na página de reset
    if (token && !window.location.pathname.includes("reset-password.html")) {
        window.location.href = "/reset-password.html?token=" + token;
    }


    // 3ª Função redefinindo a senha
    $("#reset-password").on("submit", function (event) {
        event.preventDefault();

        let newPassword = $("#newPassword").val();
        let confirmPassword = $("#confirmPassword").val();

        //verificação das senhas
        if (newPassword != confirmPassword) {
            $("#mensagemErro").text("As senhas não são iguais.").show();
            return;
        }

        $.ajax({
            url: "https://api.exododevs.com/auth/reset-password",
            type: "POST",
            data: {
                token: token,
                password: newPassword
            },
            success: function () {
                window.location.href = "/back_login.html";
            },
            error: function () {
                $("#mensagemErro").text("Erro ao redefinir senha.").show();
            }
        });

    });



});
