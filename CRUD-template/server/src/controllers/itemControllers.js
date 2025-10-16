import prisma from "../../prisma-client/prisma-client.js";

export const getAllItems = async (req, res) => {
  try {
    const items = await prisma.item.findMany();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong." });
  }
};

export const findItem = async (req, res) => {
  try {
    const itemId = parseInt(req.params.id);
    const item = await prisma.item.findUnique({ where: { id: itemId } });

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to find item." });
  }
};

export const updateItem = async (req, res) => {
  try {
    const { title, description, image, done, createdAt } = req.body;
    const itemId = parseInt(req.params.id);

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (image) updateData.image = image;
    if (done) updateData.done = done;
    if (createdAt) updateData.createdAt = createdAt;

    const item = await prisma.item.update({
      where: { id: itemId },
      data: updateData,
    });

    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to updated item." });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const itemId = parseInt(req.params.id);

    await prisma.item.delete({ where: { id: itemId } });
    res.json({ message: "Items successfully deleted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete item." });
  }
};

export const createItem = async (req, res) =>{
  try{
    const { title, description, image } = req.body;

    const newItem = await prisma.item.create({
      data: {
        title,
        description,
        image
      }
    })

    res.status(201).json(newItem);
  } catch (err) {
    console.error(err);
  }
}