import express from "express";
import { hobbies, posts, users } from "../constants.js";

const appRouter = express.Router();

appRouter.get("/get-users", (req, res) => {
  res.status(200).json({
    success: true,
    data: users,
  });
});

appRouter.get("/get-hobby-by-userId/:userId", (req, res) => {
  const userId = req.params.userId;
  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID is required",
    });
  }
  const hobby = hobbies.find((hobby) => hobby.userId === parseInt(userId));
  if (!hobby) {
    return res.status(404).json({
      success: false,
      message: "Hobby not found",
    });
  }
  res.status(200).json({
    success: true,
    data: hobby,
  });
});

appRouter.post("/add-user", (req, res) => {
  const { name, age } = req.body;
  const newUser = {
    id: users.length + 1,
    name,
    age,
  };
  users.push(newUser);
  res.status(201).json({
    success: true,
    data: newUser,
  });
});

appRouter.get("/get-post-by-userId/:userId", (req, res) => {
  const userId = req.params.userId;
  const userPosts = posts.filter((post) => post.userId === parseInt(userId));
  if (userPosts.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No posts found for this user",
    });
  }
  res.status(200).json({
    success: true,
    data: userPosts,
  });
});

export default appRouter;
