import express from "express";
import pizzaController from "../controllers/pizzaController.js";
import validatePizzaData from "../middleware/validatePizzaData.js";
import checkPizzaExists from "../middleware/checkPizzaExists.js";

const router = express.Router();

// mettiamo tutti gli endpoint qui
router.get("/", pizzaController.index);

router.get("/:id", checkPizzaExists, pizzaController.showWithDetails);

router.post("/", pizzaController.store);

router.put("/:id", pizzaController.update);

router.patch("/:id", pizzaController.modify);

router.delete("/:id", checkPizzaExists, pizzaController.destroy);

export default router;
