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
    res.status(302).redirect("http://localhost:4001/get_all_prodacts");
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ONE

const getOneProdact = async (req, res) => {
  try {
    const { id } = req.params;
    const products = read_file("prodact.json");

    const foundedProdact = products.find((product) => product.id === id);

    if (!foundedProdact) {
      return res.status(302).redirect("http://localhost:4001/get_all_prodacts");
    }

    res.status(200).render("details", { foundedProdact });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE

const updateProdact = async (req, res) => {
  try {
    const prodacts = read_file("prodact.json");
    const { title, description, price } = req.body;
    const { id } = req.params;

    const foundedProdact = prodacts.find((prodact) => prodact.id === id);

    if (!foundedProdact) {
      return res.status(302).redirect("http://localhost:4001/get_all_prodacts");
    }

    prodacts.forEach((element) => {
      if (element.id === id) {
        element.title = title ? title : element.title;
        element.description = description ? description : element.description;
        element.price = price ? price : element.price;
      }
    });

    write_file("prodact.json", prodacts);
    res.status(302).redirect("http://localhost:4001/get_all_prodacts");
  } catch (error) {
    res.status(500).json({
      message: error.message, 
    });
  }
};

//  DELETE

const deleteProdact = async (req, res) => {
  try {
    const { id } = req.params;
    const prodacts = read_file("prodact.json");

    const foundedProdact = prodacts.find((element) => element.id === id);

    if (!foundedProdact) {
      return res.status(302).redirect("http://localhost:4001/get_all_prodacts");
    }

    prodacts.forEach((item, idx) => {
      if (item.id === id) {
        prodacts.splice(idx, 1);
      }
    });

    write_file("prodact.json", prodacts);
    res.status(302).redirect("http://localhost:4001/get_all_prodacts");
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
