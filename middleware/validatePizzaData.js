function validatePizzaData(req, res, next) {
  const dati = req.body;
  if (dati.name === undefined || dati.name.length === 0) {
    res.status(400);
    return res.json({
      error: "Client error",
      message: "Il name è obbligatorio",
    });
  }
  next();
}

export default validatePizzaData;
