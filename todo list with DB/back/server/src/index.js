import express from "express";
import { prisma } from "./db.js";
import { joi } from "joi";

const app = express();
app.use(express.json());

const endApp = (req, res) => {
  const { data, message, success } = req.body;
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.json({ data, meta: { message, success } });
};

app.get(
  `/`,
  async (req, res, next) => {
    const { data } = req.body;
    req.body.data = data;
    req.body.message = `아무튼 성공`;
    req.body.success = true;
    next();
  },
  endApp,
);

app.listen(3001, (req, res) => {
  console.log(`Todo List Server`);
});
