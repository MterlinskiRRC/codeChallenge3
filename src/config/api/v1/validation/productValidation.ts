import Joi from "joi";

const categoryValues = ["electronics", "clothing", "food", "tools", "other"] as const;

export const createProductSchema = Joi.object({
    name: Joi.string().min(2).max(80).required(),
    sku: Joi.string()
        .pattern(/^[A-Z]{3}\d{4}$/)
        .required(),
    quantity: Joi.number().integer().min(0).required(),
    price: Joi.number()
        .positive()
        .precision(2)
        .required(),
    category: Joi.string()
        .valid(...categoryValues)
        .required(),
});

export const updateProductSchema = Joi.object({
    name: Joi.string().min(2).max(80),
    quantity: Joi.number().integer().min(0),
    price: Joi.number().positive(),
    category: Joi.string().valid(...categoryValues),
}).min(1); // at least one field
