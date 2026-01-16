import pizzasArray from "../data/menu.js";
function checkPizzaExists(req, res, next) {
  const id = parseInt(req.params.id);
  const pizza = pizzasArray.find((p) => p.id === id);

  req.pizza = pizza;

  if (pizza === undefined) {
    res.status(404);
    return res.json({
      error: "Not found",
      message: "Pizza non esiste",
    });
  }

  next();
}

export default checkPizzaExists;
