import { Pet, pets } from "../data/pets";
import { Request, Response } from "express";

type PetQueryParams = {
  species?: string;
  adopted?: "true" | "false";
  minAge?: string;
  maxAge?: string;
};

export const getPets = (
  req: Request<{}, unknown, {}, PetQueryParams>,
  res: Response<Pet[]>,
): void => {
  const { species, adopted, minAge, maxAge } = req.query;

  let filteredPets: Pet[] = pets;

  if (species) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean =>
        pet.species.toLowerCase() === species.toLowerCase(),
    );
  }

  if (adopted) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.adopted === JSON.parse(adopted),
    );
  }

  if (minAge) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.age >= Number(minAge),
    );
  }

  if (maxAge) {
    const t = JSON.parse(maxAge);
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.age <= Number(maxAge),
    );
  }

  res.json(filteredPets);
};

export const getPetById = (
  req: Request<{ id: string }>,
  res: Response<Pet | { message: string }>,
): void => {
  const petId = req.params.id;
  const foundPet = pets.find((pet) => pet.id.toString() === petId);
  if (!foundPet) {
    res.status(404).json({ message: "No pet with that ID" });
  } else {
    res.json(foundPet);
  }
};
