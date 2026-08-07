import prisma from '../prisma/client.js'; // importa o singleton do Prisma

// GET /mensagens — lista todas as mensagens (mais recentes primeiro, com dados do autor)
export async function listarMensagens(req, res, next) {
  try {
    const mensagens = await prisma.mensagem.findMany({
      orderBy: { criadoEm: 'desc' },
      include: { autor: { select: { nome: true, fotoUrl: true } } },
    });
    res.json(mensagens);
  } catch (erro) {
    next(erro);
  }
}

// 🎯 POST /mensagens — cria uma nova mensagem
// Siga o mesmo padrão do criarAluno
// Valide que texto não está vazio (400 se faltar)
export async function criarMensagem(req, res, next) {
  const { texto, imagemUrl, autorId } = req.body;

  if (!texto || texto.trim() === '') {
    return res.status(400).json({ erro: 'O campo texto é obrigatório.' });
  }

  const autorIdNumerico = Number(autorId);
  if (isNaN(autorIdNumerico)) {
    return res.status(400).json({ erro: 'O autorId deve ser um número válido.' });
  }

  try {
    const mensagemCriada = await prisma.mensagem.create({
      data: { texto, imagemUrl, autorId: autorIdNumerico },
    });
    return res.status(201).json(mensagemCriada);
  } catch (erro) {
    if (erro.code === 'P2003') {
      return res.status(400).json({ erro: 'Autor não encontrado. Verifique o autorId.' });
    }
    next(erro);
  }
}

// 🎯 DELETE /mensagens/:id — deleta uma mensagem
// Siga o mesmo padrão do deletarAluno
export async function deletarMensagem(req, res, next) {
  // 1. Extraia o id de req.params
  const { id } = req.params;

  try {
    // 2. Use prisma.mensagem.delete() para remover a mensagem
    await prisma.mensagem.delete({
      where: { id: Number(id) }, // Converte o id para número
    });
    // 3. Retorne status 204 (sem conteúdo) com res.status(204).end()
    return res.status(204).end(); // Retorna 204 No Content
  } catch (error) {
    console.error("Erro ao deletar mensagem:", error);
    // Se a mensagem não existir, o Prisma lança um erro
    return res.status(404).json({ erro: 'Mensagem não encontrada' });
  }
}