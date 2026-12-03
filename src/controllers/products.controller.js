import {
    getProducts,
    getProduct,
    addProduct,
    removeProduct
} from '../services/product.service.js';


export const getAll = async (req, res, next) => {
    try {
        const products = await getProducts();
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
};


export const getById = async (req, res, next) => {
    try {
        const product = await getProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
};


export const create = async (req, res, next) => {
    try {
        const { name, description, price, stock, category } = req.body;

        if (!name || !description || price == null || stock == null || !category) {
            return res.status(400).json({
                error: 'Faltan datos obligatorios del producto'
            });
        }

        const product = await addProduct({
            name,
            description,
            price,
            stock,
            category
        });

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
};


export const remove = async (req, res, next) => {
    try {
        const product = await removeProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente',
            product
        });
    } catch (error) {
        next(error);
    }
};

