const express = require("express");
const { adminOnly } = require("../middleware/authMiddleware");
const { validateLevelAge } = require("../models/User");

/**
 * ქმნის სტანდარტულ CRUD როუტერს ნებისმიერი Mongoose მოდელისთვის.
 * @param {import("mongoose").Model} Model
 * @param {string} resourceName - ქართული სახელწოდება პასუხებისთვის
 * @param {{ writeAdminOnly?: boolean }} options
 */
function createCrudRouter(Model, resourceName, options = {}) {
  const router = express.Router();
  const writeMiddleware = options.writeAdminOnly ? [adminOnly] : [];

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
  router.post("/", ...writeMiddleware, async (req, res) => {
    try {
      if (Model.modelName === "User") {
        const levelAgeError = validateLevelAge(req.body.level || "junior", req.body.age);
        if (levelAgeError) {
          return res.status(400).json({ success: false, message: levelAgeError });
        }
      }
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
      if (Model.modelName === "User") {
        const existing = await Model.findById(req.params.id);
        if (!existing) {
          return res.status(404).json({
            success: false,
            message: `${resourceName} ვერ მოიძებნა`,
          });
        }
        const effectiveLevel = req.body.level ?? existing.level ?? "junior";
        const effectiveAge = req.body.age !== undefined ? req.body.age : existing.age;
        const levelAgeError = validateLevelAge(effectiveLevel, effectiveAge);
        if (levelAgeError) {
          return res.status(400).json({ success: false, message: levelAgeError });
        }
      }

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

  router.put("/:id", ...writeMiddleware, updateHandler);
  router.patch("/:id", ...writeMiddleware, updateHandler);

  // DELETE - წაშლა ID-ით
  router.delete("/:id", ...writeMiddleware, async (req, res) => {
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
