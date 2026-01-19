import pizzeArray from "../data/menu.js";
import connection from "../data/db.js";

function index(req, res, next) {
  const query = "SELECT * FROM `pizza`";

  connection.query(query, (err, result) => {
    if (err) return next(err);

    res.json({
      results: result,
    });
  });
}

function show(req, res, next) {
  const pizza = req.pizza;
  res.json(pizza);
}

function showWithDetails(req, res, next) {
  const id = req.params.id;

  const ingredientsQuery = `
        SELECT ingredients.* 
        FROM ingredients
        INNER JOIN ingredient_pizza
        ON ingredients.id = ingredient_pizza.ingredient_id
        WHERE ingredient_pizza.pizza_id = ? 
      `;

  connection.query(ingredientsQuery, [id], (err, ingredientsResult) => {
    if (err) next(err);

    const pizza = {
      ...req.pizza,
      ingredients: ingredientsResult,
    };

    res.json(pizza);
  });
}

function store(req, res) {
  const dati = req.body;

  // Calcolo del successivo id
  const newId = pizzeArray[pizzeArray.length - 1].id + 1;

  const newPizza = {
    id: newId,
    name: dati.name,
    image: dati.image,
    ingredients: dati.ingredients,
  };

  pizzeArray.push(newPizza);

  res.status(201);
  res.json(newPizza);
}

function update(req, res) {
  const pizza = req.pizza;

  const dati = req.body;

  pizza.name = dati.name;
  pizza.image = dati.image;
  pizza.ingredients = dati.ingredients;

  res.json(pizza);
}

function modify(req, res) {
  const id = parseInt(req.params.id);
  res.send(`Modifica parziale di pizza ${id}`);
}

function destroy(req, res, next) {
  const id = req.params.id;
  const query = "DELETE FROM `pizzas` WHERE id = ?";
  connection.query(query, [id], (err) => {
    if (err) next(err);
    res.sendStatus(204);
  });
}

const controller = {
  index,
  show,
  store,
  update,
  modify,
  destroy,
  showWithDetails,
};

export default controller;
