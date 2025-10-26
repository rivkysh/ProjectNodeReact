const Products = require("../modulels/products")
const User = require("../modulels/UserMoudle")
const Basket=require("../modulels/Basket")
const addProduct = async (req, res) => {
    const { name, description, price, imageUrl, category, rating, inventoryStatus } = req.body
    if (!name || !price || !category) {
        return res.status(400).json({ massage: "All fileds are requrired" })
    }
    const update = await Products.create({ name, description, price, imageUrl, category,rating, inventoryStatus })
    res.json(update)
}

const getAllProduct = async (req, res) => {
    const all = await Products.find();
    res.json(all)
}

const updateProduct = async (req, res) => {
    const { name, description, price, imageUrl, category } = req.body;
    const { id } = req.params;
    const item = await Products.findById(id);
    if (!item) {
        return res.status(404).json({ message: "not found" });
    }

    item.name = name;
    item.description = description;
    item.price = price;
    item.imageUrl = imageUrl;
    item.category = category;

    const updatedItem = await item.save();
    res.json(updatedItem);
};


const deletProduct = async (req, res) => {
    const { id } = req.params
    const item = await Products.findById(id)
    await item.deleteOne()
    await Basket.updateMany(
            {},
            { $pull: { products: { product: id } } }
   );
  res.status(200).json({ message: 'המוצר נמחק וגם הוסר מכל הסלים' });
    res.send("the item is delete")
}
const getOneProduct=async(req,res)=>{
const {id}=req.params
const product=await Products.findById(id)
res.json(product);
}


module.exports = { addProduct, getAllProduct, updateProduct, deletProduct,getOneProduct,getOneProduct}