const http = require('http');
const port = 3000;
const { somar, multiplicar, subtrair, dividir } = require('./operacoes_matematicas');
const { SalvarLog, LerLog } = require('./utils');
const server = http.createServer((req, res) => {
    const { method, url } = req;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }
    if (url === '/logs' && method === 'GET') {
        const logs = LerLog() || [];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(logs));
    }
    const processOperation = (fn, nome) => {
        let body = '';
        req.on('data', chunk => (body += chunk));
        req.on('end', () => {
            try {
                const { a, b } = JSON.parse(body);
                const resultado = fn(parseFloat(a), parseFloat(b));
                // SalvarLog(nome, a, b, resultado);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ sucesso: true, operacao: nome, resultado }));
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ sucesso: false, erro: e.message }));
            }
        });
    };
    if (url === '/somar' && method === 'POST') return processOperation(somar, 'Soma');
    if (url === '/subtrair' && method === 'POST') return processOperation(subtrair, 'Subtração');
    if (url === '/multiplicar' && method === 'POST') return processOperation(multiplicar, 'Multiplicar');
    if (url === '/dividir' && method === 'POST') return processOperation(dividir, 'Divisão');
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
});
server.listen(port, () => console.log(`Servidor online na porta ${port}`));