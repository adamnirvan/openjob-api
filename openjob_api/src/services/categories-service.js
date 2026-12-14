import * as categoriesRepository from '../repositories/categories-repository.js';

const addCategory = async ({ name }) => {
  return await categoriesRepository.addCategory({ name });
};

const getAllCategories = async () => {
  return await categoriesRepository.getAllCategories();
};

const getCategoryById = async (id) => {
  return await categoriesRepository.getCategoryById(id);
};

const updateCategory = async (id, { name }) => {
  return await categoriesRepository.updateCategory(id, { name });
};

const deleteCategory = async (id) => {
  return await categoriesRepository.deleteCategory(id);
};

export {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};