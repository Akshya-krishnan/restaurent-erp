const express = require("express");
const router = express.Router();

const {
  createMenu,
  getMenus,
  updateMenu,
  deleteMenu
} = require("../controllers/menuController");

// create menu
router.post("/", createMenu);

// get all menu
router.get("/", getMenus);

// update menu
router.put("/:id", updateMenu);

// delete menu
router.delete("/:id", deleteMenu);

module.exports = router;