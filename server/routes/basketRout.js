const express = require("express")
const router = express.Router()

const Basket = require("../modulels/Basket")
const basketConteoller = require("../controlers/basketontroller")
const verify = require("../middleware/vrtfyjwt")

router.delete("/deleteBasket",verify, basketConteoller.deleteBasket)
 router.post("/addToBasket", verify, basketConteoller.addToBasket)
router.post("/updateCount", verify, basketConteoller.updateCount)
router.get("/getAllBasket",verify, basketConteoller.getAllBasket)
router.delete("/claerBasket",verify,basketConteoller.clearBasket)
module.exports=router