import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Offer } from "../models/index.ts";
import type { IOffer } from "../models/Offer.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

const MAX_CODE_ATTEMPTS = 10;

// Solo los campos pedidos (sin createdAt/updatedAt)
const toOfferResponse = (offer: IOffer) => ({
    id: offer.id,
    name: offer.name,
    code: offer.code,
    discountPercentage: offer.discountPercentage,
    isUsed: offer.isUsed,
});

export class OfferController {

    public async createOffer(req: Request, res: Response) {
        try {
            // Solo name y discountPercentage vienen del cliente; code e isUsed los decide el servidor
            const { name, discountPercentage } = req.body;

            // El código puede chocar con uno existente (usado o no): MySQL lo rechaza por unique y se reintenta
            for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt++) {
                try {
                    const offer = await Offer.create({
                        name,
                        discountPercentage,
                        code: generateSixDigitCode(),
                        isUsed: false,
                    });
                    return res.status(201).json(toOfferResponse(offer));
                } catch (error) {
                    if (!(error instanceof UniqueConstraintError)) {
                        throw error;
                    }
                }
            }

            return res.status(500).json({ message: "could not generate a unique code" });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "internal server error" });
        }
    }

    public async getOffers(req: Request, res: Response) {
        try {
            const offers = await Offer.findAll({
                order: [["id", "ASC"]],
            });
            return res.status(200).json(offers.map(toOfferResponse));
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "internal server error" });
        }
    }
}
