import express from "express";
import { prisma } from "./db.js";
import joi from "joi";
import fs from "node:fs/promises";

const app = express();
app.use(express.json());

const endApp = async (req, res) => {
  const { data, errcode, message, success } = req;
  if (success) {
    res.set(`content-type`, `application/json; charset=utf-8`);
    res.json({ data });
  } else {
    const fields = ``;
    res.set(`content-type`, `application/json; charset=utf-8`);
    res.json({ error: { code: errcode, message, fields } });
  }
};

app.get(
  `/`,
  async (req, res, next) => {
    const html = await fs.readFile(`./calendar.html`, `utf-8`);
    if (html) {
      res.set(`content-type`, `text/html; charset=utf-8`);
      res.send(html);
    } else {
      req.message = `아무튼 실패`;
      req.success = false;
      next();
    }
  },
  endApp,
);

app.get(
  `/:data`,
  async (req, res, next) => {
    const { data } = req.params;
    req.data = data;
    req.success = true;
    next();
  },
  endApp,
);

app.listen(3001, (req, res) => {
  console.log(`Todo List Server`);
});
