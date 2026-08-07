// Middleware de log — registra cada requisição no terminal
export default function logger(req, res, next) {
  const inicio = Date.now(); // Marca o momento em que a requisição chegou

    res.on('finish', () => { // Quando a resposta for enviada...
      const duracao = Date.now() - inicio; // Calcula a duração total da requisição
      const agora = new Date().toISOString(); // Obtém o timestamp atual formatado
      // Imprime o log com timestamp, método, URL, status code e duração
      console.log(`[${agora}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duracao}ms)`);
    });

    next(); // Passa a requisição para o próximo middleware ou rota                                     // passa para o próximo middleware/rota
}