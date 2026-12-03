

import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from '../models/product.model.js';

export const getProducts = async () => {
    return await getAllProducts();
};

export const getProduct = async (id) => {
    return await getProductById(id);
};


export const addProduct = async (product) => {
    return await createProduct(product);
};


export const removeProduct = async (id) => {
    const product = await getProductById(id);

    if (!product) {
        return null;
    }

    await deleteProduct(id);

    return product;
};

