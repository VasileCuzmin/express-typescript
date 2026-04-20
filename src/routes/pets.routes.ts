import express, { Router } from "express";
import { getPetById, getPets } from "../controllers/pets.controllers";
import { validateNumericId, pleaseAuth } from "../middleware/pets.middleware";

export const petRouter: Router = express.Router();

petRouter.get("/", getPets);

petRouter.get("/:id", pleaseAuth, validateNumericId, getPetById);
