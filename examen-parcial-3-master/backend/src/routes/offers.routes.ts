import { Router } from "express";
import { OfferController } from "../controllers/offers.controller.ts";
import { createOfferValidator } from "../validators/offer.ts";
import { validate } from "../middlewares/validateData.ts";

export class OfferRoutes {
    static get router(): Router {
        const router = Router();
        const offerController = new OfferController();

        router.get('/', offerController.getOffers);
        router.post('/', createOfferValidator, validate, offerController.createOffer);

        return router;
    }
}
