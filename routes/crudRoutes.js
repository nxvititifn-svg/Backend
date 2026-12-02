const express = require("express");

/**
 * ქმნის სტანდარტულ CRUD როუტერს ნებისმიერი Mongoose მოდელისთვის.
 * @param {import("mongoose").Model} Model
 * @param {string} resourceName - ქართული სახელწოდება პასუხებისთვის
 */
function createCrudRouter(Model, resourceName) {
  const router = express.Router();

  const handleError = (res, err) => {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "ასეთი ჩანაწერი უკვე არსებობს (დუბლიკატი)",
      });
    }
    return res.status(500).json({ success: false, message: err.message });
  };

  // GET - ყველა ჩანაწერის წაკითხვა
  router.get("/", async (req, res) => {
    try {
      const items = await Model.find();
      res.status(200).json({
        success: true,
        message: `${resourceName} წარმატებით ჩაიტვირთა`,
        count: items.length,
        data: items,
      });
    } catch (err) {
      handleError(res, err);
    }
  });

  // GET - ერთი ჩანაწერის წაკითხვა ID-ით
  router.get("/:id", async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`,
        });
      }
      res.status(200).json({ success: true, data: item });
    } catch (err) {
      handleError(res, err);
    }
  });

  // POST - ახალი ჩანაწერის დამატება
  router.post("/", async (req, res) => {
    try {
      const created = await Model.create(req.body);
      res.status(201).json({
        success: true,
        message: `${resourceName} წარმატებით დაემატა`,
        data: created,
      });
    } catch (err) {
      handleError(res, err);
    }
  });

  // PUT / PATCH - განახლება ID-ით
  const updateHandler = async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`,
        });
      }
      res.status(200).json({
        success: true,
        message: `${resourceName} წარმატებით განახლდა`,
        data: updated,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  router.put("/:id", updateHandler);
  router.patch("/:id", updateHandler);

  // DELETE - წაშლა ID-ით
  router.delete("/:id", async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`,
        });
      }
      res.status(200).json({
        success: true,
        message: `${resourceName} წარმატებით წაიშალა`,
        data: deleted,
      });
    } catch (err) {
      handleError(res, err);
    }
  });

  return router;
}

module.exports = createCrudRouter;
