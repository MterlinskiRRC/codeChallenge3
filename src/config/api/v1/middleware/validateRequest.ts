import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";
import { HTTP_STATUS } from "../../../../constants/httpConstants";

export const validateRequest =
    (schema: ObjectSchema) =>
    (req: Request, res: Response, next: NextFunction) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            return res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Validation error",
                details: error.details.map((d: any) => d.message),
            });
        }

        req.body = value;
        next();
    };
