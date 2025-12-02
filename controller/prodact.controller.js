const { read_file, write_file } = require("../fs/file_manager");
const { v4 } = require("uuid");

// GET ALL

const getAllProdacts = async (req, res) => {
  try {
    const prodacts = read_file("prodact.json");
    res.status(200).render("index", { prodacts });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD

const addProdact = async (req, res) => {
  try {
    const { title, description, price, time } = req.body;

    const prodact = read_file("prodact.json");

    prodact.push({
      id: v4(),
      title,
      description,
      price,
      time: `${new Date().getHours()}:${new Date().getMinutes()}`,
    });

    write_file("prodact.json", prodact);
    res.status(302).redirect("http://localhost:4001/get_all_prodacts")
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ONE

const getOneProdact = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE

const updateProdact = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//  DELETE

const deleteProdact = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllProdacts,
  getOneProdact,
  addProdact,
  updateProdact,
  deleteProdact,
};
