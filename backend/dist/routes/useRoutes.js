"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const useControllers_1 = require("../controller/useControllers");
const router = (0, express_1.Router)();
router.get('/', useControllers_1.getUsers);
router.post('/', useControllers_1.createUser);
exports.default = router;
