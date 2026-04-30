const db = require('../config/db');

// Listar todas (com nome do produto)
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT m.*, p.nome AS produto_nome
      FROM movimentacoes m
      JOIN produtos p ON m.produto_id = p.id
      ORDER BY m.data_movimentacao DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar movimentações', details: err.message });
  }
};

// Buscar por ID
const getById = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT m.*, p.nome AS produto_nome
      FROM movimentacoes m
      JOIN produtos p ON m.produto_id = p.id
      WHERE m.id = ?
    `, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Movimentação não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar movimentação', details: err.message });
  }
};

// Criar (entrada ou saída) — atualiza estoque automaticamente
const create = async (req, res) => {
  const { produto_id, tipo, quantidade, observacao } = req.body;
  if (!produto_id || !tipo || !quantidade) {
    return res.status(400).json({ error: 'produto_id, tipo e quantidade são obrigatórios' });
  }
  if (!['entrada', 'saida'].includes(tipo)) {
    return res.status(400).json({ error: 'Tipo deve ser "entrada" ou "saida"' });
  }

  const conn = await (await import('../config/db.js')).default.getConnection
    ? db.getConnection()
    : null;

  try {
    // Verifica estoque para saída
    const [produto] = await db.query('SELECT quantidade_estoque FROM produtos WHERE id = ?', [produto_id]);
    if (produto.length === 0) return res.status(404).json({ error: 'Produto não encontrado' });

    if (tipo === 'saida' && produto[0].quantidade_estoque < quantidade) {
      return res.status(400).json({ error: 'Estoque insuficiente para saída' });
    }

    // Registra movimentação
    const [result] = await db.query(
      'INSERT INTO movimentacoes (produto_id, tipo, quantidade, observacao) VALUES (?, ?, ?, ?)',
      [produto_id, tipo, quantidade, observacao]
    );

    // Atualiza estoque
    const op = tipo === 'entrada' ? '+' : '-';
    await db.query(
      `UPDATE produtos SET quantidade_estoque = quantidade_estoque ${op} ? WHERE id = ?`,
      [quantidade, produto_id]
    );

    res.status(201).json({ id: result.insertId, message: 'Movimentação registrada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao registrar movimentação', details: err.message });
  }
};

// Atualizar observação
const update = async (req, res) => {
  const { observacao } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE movimentacoes SET observacao=? WHERE id=?',
      [observacao, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Movimentação não encontrada' });
    res.json({ message: 'Movimentação atualizada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar movimentação', details: err.message });
  }
};

// Deletar
const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM movimentacoes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Movimentação não encontrada' });
    res.json({ message: 'Movimentação deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar movimentação', details: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
