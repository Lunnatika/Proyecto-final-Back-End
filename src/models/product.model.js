import { db } from '../config/firebase.js'; // Ajustá la ruta según dónde tengas tu config de Firebase
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export const ProductModel = {
    // Traer todos
    async findAll() {
        const snapshot = await getDocs(productsCollection);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },

    // Traer uno por ID
    async findById(id) {
        const productRef = doc(db, 'products', id);
        const productSnap = await getDoc(productRef);
        return productSnap.exists() ? { id: productSnap.id, ...productSnap.data() } : null;
    },

    // Crear uno nuevo
    async create(data) {
        const docRef = await addDoc(productsCollection, data);
        return { id: docRef.id, ...data };
    },

    // Actualizar precio y stock
    async update(id, data) {
        const productRef = doc(db, 'products', id);
        await updateDoc(productRef, data);
        return { id, ...data };
    },

    // Eliminar
    async delete(id) {
        const productRef = doc(db, 'products', id);
        await deleteDoc(productRef);
        return id;
    }
};