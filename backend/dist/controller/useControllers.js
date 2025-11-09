"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUsers = void 0;
const User_1 = __importDefault(require("../models/User"));
const getUsers = async (_req, res) => {
    const users = await User_1.default.find();
    res.json(users);
};
exports.getUsers = getUsers;
const createUser = async (req, res) => {
    const { name, email, age, role } = req.body;
    const newUser = new User_1.default({ name, email, age, role });
    await newUser.save();
    res.status(201).json(newUser);
};
exports.createUser = createUser;
