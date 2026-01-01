const Todo = require("../models/Todo");

// 🔹 CREATE - Tambah data baru
exports.createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 🔹 READ - Lihat semua todo
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 READ by ID - Lihat todo tertentu
exports.getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo tidak ditemukan" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 UPDATE - Ubah todo
exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!todo) return res.status(404).json({ message: "Todo tidak ditemukan" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 DELETE - Hapus todo
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo tidak ditemukan" });
    res.json({ message: "Todo berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
