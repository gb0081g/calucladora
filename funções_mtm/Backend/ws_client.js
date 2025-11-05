const http    = require("http");
const promt = require("prompt-sync")();
let dados   = a = 0 , b = 0 ;
const fs      = require("fs");
 a = promt("Digite o valor de a: ");
 b = promt("Digite o valor de b: ");
const payload = {
    hostname : "localhost",
    port     : 3000,
    path     : "/dividir",
    method   : "POST",
    headers  : {"Content-Type":"application/json"}
};

const request = http.request(payload, response => {
    let resposta_txt = "";
    response.on("data", chunk => resposta_txt += chunk);
    response.on("end", ()=> {
        console.log(`Resposta recebida: ${resposta_txt}`);
    });
});

request.write(dados = JSON.stringify({a: Number(a), b: Number(b)}));
request.end();