import express from "express";
import { prisma } from "./db.js";
import joi from "joi";
import fs from "node:fs/promises";

const app = express();
app.use(express.json());

const endApp = async (req, res) => {
  const { data, errcode, message, success } = req;
  res.set(`content-type`, `application/json; charset=utf-8`);
  if (success) {
    res.json({ data });
  } else {
    const fields = ``;
    res.json({ error: { code: errcode, message, fields } });
  }
};

app.get(
  `/api`,
  (req, res, next) => {
    req.data = `API HOME`;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/users`,
  async (req, res, next) => {
    req.data = 1;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/users/:data`,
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
