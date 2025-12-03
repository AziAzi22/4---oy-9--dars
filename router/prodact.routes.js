const {Router} = require("express")
const { getAllProdacts, getOneProdact, addProdact, updateProdact, deleteProdact } = require("../controller/prodact.controller")

const prodactRouter = Router()

prodactRouter.get("/get_all_prodacts", getAllProdacts)
prodactRouter.get("/get_one_prodact/:id", getOneProdact)
prodactRouter.post("/add_prodact", addProdact)
prodactRouter.post("/update_prodact/:id", updateProdact)
prodactRouter.post("/delete_prodact/:id", deleteProdact)

module.exports = prodactRouter      