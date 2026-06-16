import { ProductModel } from '../models/product.model.js';

export const getAllProducts = async () => {
    return await ProductModel.findAll();
};

export const getProductById = async (id) => {
    return await ProductModel.findById(id);
};

export const createProduct = async (productData) => {
    return await ProductModel.create(productData);
};

export const updateProduct = async (id, updateData) => {
    return await ProductModel.update(id, updateData);
};

export const deleteProduct = async (id) => {
    return await ProductModel.delete(id);
};