const db = require('../config/db');

// Listar todos (com nome do fornecedor)
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, f.nome AS fornecedor_nome
      FROM produtos p
      LEFT JOIN fornecedores f ON p.fornecedor_id = f.id
      ORDER BY p.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar produtos', details: err.message });
  }
};

// Buscar por ID
const getById = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, f.nome AS fornecedor_nome
      FROM produtos p
      LEFT JOIN fornecedores f ON p.fornecedor_id = f.id
      WHERE p.id = ?
    `, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar produto', details: err.message });
  }
};

// Criar
const create = async (req, res) => {
  const { nome, descricao, preco, quantidade_estoque, fornecedor_id } = req.body;
  if (!nome || preco === undefined) return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
  try {
    const [result] = await db.query(
      'INSERT INTO produtos (nome, descricao, preco, quantidade_estoque, fornecedor_id) VALUES (?, ?, ?, ?, ?)',
      [nome, descricao, preco, quantidade_estoque || 0, fornecedor_id || null]
    );
    res.status(201).json({ id: result.insertId, message: 'Produto criado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar produto', details: err.message });
  }
};

// Atualizar
const update = async (req, res) => {
  const { nome, descricao, preco, quantidade_estoque, fornecedor_id } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE produtos SET nome=?, descricao=?, preco=?, quantidade_estoque=?, fornecedor_id=? WHERE id=?',
      [nome, descricao, preco, quantidade_estoque, fornecedor_id || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json({ message: 'Produto atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar produto', details: err.message });
  }
};

// Deletar
const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM produtos WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json({ message: 'Produto deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar produto', details: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
