import { Product } from "../models/productModels";
import {
    createDocument,
    getAllDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
} from "../repositories/firestoreRepository";

const COLLECTION = "products";

export interface CreateProductInput {
    name: string;
    sku: string;
    quantity: number;
    price: number;
    category: string;
}

export interface UpdateProductInput {
    name?: string;
    quantity?: number;
    price?: number;
    category?: string;
}

export const createProduct = async (
    data: CreateProductInput
): Promise<Product> => {
    const now = new Date();
    const toCreate = {
        ...data,
        createdAt: now,
        updatedAt: now,
    };
    const created = await createDocument<Omit<Product, "id">>(COLLECTION, toCreate);
    return created;
};

export const getAllProducts = async (): Promise<Product[]> => {
    return getAllDocuments<Product>(COLLECTION);
};

export const getProductByIdService = async (
    id: string
): Promise<Product | null> => {
    return getDocumentById<Product>(COLLECTION, id);
};

export const updateProductService = async (
    id: string,
    data: UpdateProductInput
): Promise<Product | null> => {
    const existing = await getDocumentById<Product>(COLLECTION, id);
    if (!existing) return null;

    // SKU cannot be updated – we never accept it in UpdateProductInput
    const now = new Date();
    const toUpdate: Partial<Product> = {
        ...data,
        updatedAt: now,
    };

    const updated = await updateDocument<Product>(COLLECTION, id, toUpdate);
    return updated;
};

export const deleteProductService = async (id: string): Promise<boolean> => {
    const existing = await getDocumentById<Product>(COLLECTION, id);
    if (!existing) return false;

    await deleteDocument(COLLECTION, id);
    return true;
};
