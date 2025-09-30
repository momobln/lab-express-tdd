let tasks = [];
let currentId = 1;

export const getAllTasks = (req, res) => {
  res.status(200).json(tasks);
};

export const createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: currentId++,
    title,
    description,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};
