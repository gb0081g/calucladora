$(document).ready(function () {
    const API_URL = "http://localhost:3000";
    $(".buttons button").on("click", function () {
        const operacao = $(this).data("op");
        const a = $("#valorA").val();
        const b = $("#valorB").val();
        if (a === "" || b === "") {
            $("#resultado").text("■■ Informe os dois valores!");
            return;
        }
        $.ajax({
            url: `${API_URL}/${operacao}`,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({ a, b }),
            success: function (res) {
                $("#resultado").html(`■ ${res.operacao}: <b>${res.resultado}</b>`);
            },
            error: function () {
                $("#resultado").text("■ Erro na requisição. Verifique o servidor.");
            },
        });
    });
});