const Basket = require("../modulels/Basket")
const Product = require("../modulels/products")


const getAllBasket = async (req, res) =>{
    const currentUser = req.user;
    const yourBasket = await Basket.findOne({ user: currentUser._id })
    .populate('products.product')
    .populate('user');
    ;
    res.json(yourBasket)
}
const addToBasket = async (req, res) => {
    console.log("req.user:", req.user);
    const { id } = req.body;
    const currentUser = req.user;

    const thisProduct = await Product.findById(id);
    if (!thisProduct) {
        return res.status(404).json({ message: "Product not found" });
    }
    let basket = await Basket.findOne({ user: currentUser._id });

    if (!basket) {
        const newBasket = await Basket.create({
            user: currentUser._id,
            products: [{ product: thisProduct._id, quantity: 1 }]
        });
        return res.json(newBasket);
    }
    console.log("products in basket:", basket.products);
    //basket.products.push({ product: thisProduct._id, quantity: 1 });
    const productEntry = basket.products.find(// פה החלפתי
    item => item.product.toString() === id
);

if (productEntry) {
    productEntry.quantity += 1;
} else {
    basket.products.push({ product: thisProduct._id, quantity: 1 });
}
    await basket.save();
    res.json(basket);
};

const deleteBasket = async (req, res) => {
   const { id } = req.body;
  const currentUser = req.user;

  const basket = await Basket.findOne({ user: currentUser._id });
  if (!basket) return res.status(404).json({ message: "Basket not found" });
  const index = basket.products.findIndex(
    p => p.product.toString() === id
  );

  if (index === -1)
    return res.status(404).json({ message: "Item not in basket" });

  basket.products.splice(index, 1); 
  await basket.save();

  res.json({ message: "One item removed" });
};


const updateCount = async (req, res) => {
    const {id,tav} = req.body
    const currentUser = req.user
    let allBasket = await Basket.findOne({ user: currentUser._id })
    const count= allBasket.products.find(productId => productId.product.toString()===id);
    if(tav==="+")
    count.quantity+=1
    if(tav==="-")
    count.quantity-=1
    await allBasket.save();
   res.json(allBasket)
}

const clearBasket=async(req, res)=>{
    const {id}=req.body
    const currentUser=req.user
    console.log(currentUser.username)
    const allBasket= await Basket.findOne({user:currentUser._id})
    console.log(allBasket)
     allBasket.products=[];
    await allBasket.save()
    res.json( allBasket)
}

module.exports = { getAllBasket, addToBasket, deleteBasket,updateCount,clearBasket }