import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../../constants/httpConstants";
import {
    createProduct,
    getAllProducts,
    getProductByIdService,
    updateProductService,
    deleteProductService,
} from "../services/productService";

export const healthCheck = (_req: Request, res: Response) => {
    res.status(HTTP_STATUS.OK).json({ status: "ok" });
};

export const getProducts = async (_req: Request, res: Response) => {
    const products = await getAllProducts();
    res.status(HTTP_STATUS.OK).json(products);
};

export const getProductById = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const product = await getProductByIdService(id);
    if (!product) {
        return res
            .status(HTTP_STATUS.NOT_FOUND)
            .json({ message: "Product not found" });
    }
    res.status(HTTP_STATUS.OK).json(product);
};

export const createProductController = async (req: Request, res: Response) => {
    const product = await createProduct(req.body);
    res.status(HTTP_STATUS.CREATED).json(product);
};

export const updateProductController = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const updated = await updateProductService(id, req.body);
    if (!updated) {
        return res
            .status(HTTP_STATUS.NOT_FOUND)
            .json({ message: "Product not found" });
    }
    res.status(HTTP_STATUS.OK).json(updated);
};

export const deleteProductController = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const deleted = await deleteProductService(id);
    if (!deleted) {
        return res
            .status(HTTP_STATUS.NOT_FOUND)
            .json({ message: "Product not found" });
    }
    res.status(HTTP_STATUS.NO_CONTENT).send();
};
