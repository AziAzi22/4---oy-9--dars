const {Router} = require("express")
const { getAllProdacts, getOne, getOneProdact, addProdact, updateProdact, deleteProdact } = require("../controller/prodact.controller")

const prodactRouter = Router()

prodactRouter.get("/get_all_prodacts", getAllProdacts)
prodactRouter.get("/get_one_prodact/:id", getOneProdact)
prodactRouter.post("/add_prodact", addProdact)
prodactRouter.put("/update_prodact/:id", updateProdact)
prodactRouter.delete("/delete_prodact/:id", deleteProdact)

module.exports = prodactRouter  