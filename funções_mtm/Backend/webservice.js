const http = require('http');
const port = 3000;
const {somar, multiplicar, subtrair, dividir} = require('./operacoes_matematicas');
const { SalvarLog, LerLog } = require('./utils');

let resultado = 0;
let body      = "";
let logs      = undefined;

const server = http.createServer((request, response) => {
    const {method, url} = request;

    //Rota Ler Log
    if (url === '/logs' && method === 'GET') {
        logs = LerLog();
        response.writeHead(200, {"content-type": "application/json"});
        return response.end(JSON.stringify(logs));
    }
    //Rota Soma
    if (url === '/somar' && method === 'POST') {
        console.log("Entrou na rota somar")
        //coletar dados recebidos na request
        body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
               const {a} = JSON.parse(body);
               const {b} = JSON.parse(body); 
               resultado = somar(a, b)

               //Envia resposta de sucesso
               response.writeHead(200, {"content-type": "text/plain"});
               return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`)
            } catch(e) {
                //Envia resposta de erro tratada
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`)
            }
        });
    }

     //Rota subtrair
    if (url === '/subtrair' && method === 'POST') {
        console.log("Entrou na rota subtrair")
        //coletar dados recebidos na request
        body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
               const {a} = JSON.parse(body);
               const {b} = JSON.parse(body); 
               resultado = subtrair(a, b)

               //Envia resposta de sucesso
               response.writeHead(200, {"content-type": "text/plain"});
               return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`)
            } catch(e) {
                //Envia resposta de erro tratada
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`)
            }
        });
    }

     //Rota Divisão
    if (url === '/dividir' && method === 'POST') {
        console.log("Entrou na rota divisão")
        //coletar dados recebidos na request
        body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
               const {a} = JSON.parse(body);
               const {b} = JSON.parse(body); 
               resultado = dividir(a, b)

               //Envia resposta de sucesso
               response.writeHead(200, {"content-type": "text/plain"});
               return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`)
            } catch(e) {
                //Envia resposta de erro tratada
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`)
            }
        });
    }

     //Rota multiplicar
    if (url === '/multiplicar' && method === 'POST') {
        console.log("Entrou na rota multiplicar")
        //coletar dados recebidos na request
        body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
               const {a} = JSON.parse(body);
               const {b} = JSON.parse(body); 
               resultado = multiplicar(a, b)

               //Envia resposta de sucesso
               response.writeHead(200, {"content-type": "text/plain"});
               return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`)
            } catch(e) {
                //Envia resposta de erro tratada
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`)
            }
        });
    }

});

server.listen(port, () => {
    console.log(`Servidor online na porta ${port}`);
});