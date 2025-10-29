const prisma = require("../utills/db");
const { asyncHandler, AppError } = require("../utills/errorHandler");

const getAllWishlist = asyncHandler(async (req, res) => {
  const items = await prisma.wishlist.findMany({
    include: { product: true, user: true },
  });
  return res.json(items);
});

const getAllWishlistByUserId = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!userId) throw new AppError("User ID is required", 400);

  const items = await prisma.wishlist.findMany({
    where: { userId },
    include: { product: true },
  });
  return res.json(items);
});

const getSingleProductFromWishlist = asyncHandler(async (req, res) => {
  const { userId, productId } = req.params;
  if (!userId || !productId) throw new AppError("User ID and Product ID are required", 400);

  const item = await prisma.wishlist.findFirst({
    where: { userId, productId },
    include: { product: true },
  });

  if (!item) throw new AppError("Wishlist item not found", 404);
  return res.json(item);
});

const createWishItem = asyncHandler(async (req, res) => {
  const { userId, productId } = req.body;
  if (!userId || !productId) throw new AppError("userId and productId are required", 400);

  // Prevent duplicates
  const exists = await prisma.wishlist.findFirst({ where: { userId, productId } });
  if (exists) throw new AppError("Item already in wishlist", 409);

  const created = await prisma.wishlist.create({ data: { userId, productId } });
  return res.status(201).json(created);
});

const deleteWishItem = asyncHandler(async (req, res) => {
  const { userId, productId } = req.params;
  if (!userId || !productId) throw new AppError("User ID and Product ID are required", 400);

  const item = await prisma.wishlist.findFirst({ where: { userId, productId } });
  if (!item) throw new AppError("Wishlist item not found", 404);

  await prisma.wishlist.delete({ where: { id: item.id } });
  return res.status(204).send();
});

module.exports = {
  getAllWishlistByUserId,
  getAllWishlist,
  createWishItem,
  deleteWishItem,
  getSingleProductFromWishlist,
};
