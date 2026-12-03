

import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc,
    doc
} from 'firebase/firestore';

import db from '../config/firebase.js';

const productsCollection = collection(db, 'products');

export const getAllProducts = async () => {
    const snapshot = await getDocs(productsCollection);

    return snapshot.docs.map(document => ({
        id: document.id,
        ...document.data()
    }));
};


export const getProductById = async (id) => {
    const document = await getDoc(doc(db, 'products', id));

    if (!document.exists()) {
        return null;
    }

    return {
        id: document.id,
        ...document.data()
    };
};


export const createProduct = async (product) => {
    const newProduct = await addDoc(productsCollection, product);

    return {
        id: newProduct.id,
        ...product
    };
};


export const deleteProduct = async (id) => {
    await deleteDoc(doc(db, 'products', id));
};