import express from "express";
import { prisma } from "./db.js";
import joi from "joi";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: `http://localhost:3000`, credentials: true }));

const endApp = async (req, res) => {
  const { data, errcode, message, success, fields } = req;
  res.set(`content-type`, `application/json; charset=utf-8`);
  if (success) {
    res.json({ data });
  } else {
    console.log(fields);
    const newFields = fields ? fields : undefined;
    res.json({ error: { code: errcode, message, fields: newFields } });
  }
};

app.get(`/`, (req, res) => {
  res.set(`content-type`, `text/plain; charset-utf-8`);
  res.send(`서버 작동중`);
});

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
    const users = await prisma.users.findMany();
    req.data = users;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/users/:email`,
  async (req, res, next) => {
    const { email } = req.params;
    const users = await prisma.users.findMany({ where: { email } });
    req.data = users;
    req.success = true;
    next();
  },
  endApp,
);

app.post(
  `/api/users`,
  async (req, res, next) => {
    const { id, pw, email } = req.body;
    await prisma.users.create({ data: { username: id, password: pw, email } });
    req.data = `유저 계정 생성 완료`;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/todolists`,
  async (req, res, next) => {
    const todos = await prisma.todolists.findMany();
    req.data = todos;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/todolists`,
  (req, res, next) => {
    req.errcode = `err`;
    req.message = `로그인 안 됨`;
    req.success = false;
    next();
  },
  endApp,
);

app.get(
  `/api/todolists/:userId`,
  async (req, res, next) => {
    const { userId } = req.params;
    const todos = await prisma.todolists.findMany({
      where: { userId: +userId },
    });
    req.data = todos;
    req.success = true;
    next();
  },
  endApp,
);

app.get(
  `/api/todolists/:userId/:date`,
  async (req, res, next) => {
    const { userId, date } = req.params;
    const todos = await prisma.todolists.findMany({
      where: { date, userId: +userId },
    });
    req.data = todos;
    req.success = true;
    next();
  },
  endApp,
);

app.post(
  `/api/todolists`,
  async (req, res, next) => {
    const { content, date, userId } = req.body;
    await prisma.todolists.create({ data: { content, date, userId } });
    req.data = `할 일 추가 완료`;
    req.success = true;
    next();
  },
  endApp,
);

app.patch(
  `/api/todolists/:id`,
  async (req, res, next) => {
    const { id } = req.params;
    const { chk } = req.body;
    await prisma.todolists.update({
      data: { isdone: chk },
      where: { id: +id },
    });
    req.data = `할 일 체크 토글`;
    req.success = true;
    next();
  },
  endApp,
);

app.patch(
  `/api/todolists/:id/:content`,
  async (req, res, next) => {
    const { id, content } = req.params;
    await prisma.todolists.update({
      data: { content },
      where: { id: +id },
    });
    req.data = `할 일 체크 토글`;
    req.success = true;
    next();
  },
  endApp,
);

app.delete(
  `/api/todolists/:id`,
  async (req, res, next) => {
    const { id } = req.params;
    await prisma.todolists.delete({ where: { id: +id } });
    req.data = `할 일 삭제 완료`;
    req.success = true;
    next();
  },
  endApp,
);

app.listen(3001, (req, res) => {
  console.log(`Todo List Server`);
});
