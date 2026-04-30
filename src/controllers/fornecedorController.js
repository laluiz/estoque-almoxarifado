const db = require('../config/db');

// Listar todos
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM fornecedores ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar fornecedores', details: err.message });
  }
};

// Buscar por ID
const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM fornecedores WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Fornecedor não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar fornecedor', details: err.message });
  }
};

// Criar
const create = async (req, res) => {
  const { nome, cnpj, telefone, email, endereco } = req.body;
  if (!nome || !cnpj) return res.status(400).json({ error: 'Nome e CNPJ são obrigatórios' });
  try {
    const [result] = await db.query(
      'INSERT INTO fornecedores (nome, cnpj, telefone, email, endereco) VALUES (?, ?, ?, ?, ?)',
      [nome, cnpj, telefone, email, endereco]
    );
    res.status(201).json({ id: result.insertId, message: 'Fornecedor criado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar fornecedor', details: err.message });
  }
};

// Atualizar
const update = async (req, res) => {
  const { nome, cnpj, telefone, email, endereco } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE fornecedores SET nome=?, cnpj=?, telefone=?, email=?, endereco=? WHERE id=?',
      [nome, cnpj, telefone, email, endereco, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Fornecedor não encontrado' });
    res.json({ message: 'Fornecedor atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar fornecedor', details: err.message });
  }
};

// Deletar
const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM fornecedores WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Fornecedor não encontrado' });
    res.json({ message: 'Fornecedor deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar fornecedor', details: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
