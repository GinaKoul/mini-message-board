async function getValidation(req, res) {
  try {
    res.json(res.validationData);
  } catch {
    next(err);
  }
}

module.exports = { getValidation };
