import express from "express";

const app = express()

const products = [
    { id: 1, name: "RTX5070", price: 7000 },
    { id: 2, name: "Mouse", price: 4500 },
    { id: 3, name: "IPHONE", price: 100000 },
    { id: 4, name: "Samsung", price: 45000 },
    { id: 5, name: "infinix", price: 70000 },
    { id: 6, name: "Tecno", price: 45000 },
];

app.get("/", (req, res) => {
    res.send("Hi I am Haider");
});
app.get("/getAllProducts", (req, res) => {
    res.send(products);
});

app.get("/getProduct", (req, res) => {
    console.log(req.query.id);
    const prd = products.filter((product) => {
        if (product.id == req.query.id) {
            return product;
        }
    });
    res.send(prd);
});

app.listen(5050, () => {
    console.log("Server is running on port 5050");
});