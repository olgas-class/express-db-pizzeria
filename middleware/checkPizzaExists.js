import connection from "../data/db.js";
function checkPizzaExists(req, res, next) {
  const id = req.params.id;

  const query = "SELECT * FROM `pizzas` WHERE `id` = ?";

  connection.query(query, [id], (err, result) => {
    if (err) next(err);

    if (result.length === 0) {
      res.status(404);
      return res.json({
        error: "Not found",
        message: "Pizza non esiste",
      });
    }

    req.pizza = result[0];
    next();
  });
}

export default checkPizzaExists;
