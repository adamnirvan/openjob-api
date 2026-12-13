import * as categoriesService from '../services/categories-service.js';

const isValidUUID = (id) => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  return uuidRegex.test(id);
};

const addCategoryHandler = async (request, response) => {
  const { name } = request.body;

  const category = await categoriesService.addCategory({ name });

  return response.status(201).json({
    status: 'success',
    message: 'Category berhasil ditambahkan',
    data: {
      id: category.id,
    },
  });
};

const getAllCategoriesHandler = async (request, response) => {
  const categories = await categoriesService.getAllCategories();

  return response.status(200).json({
    status: 'success',
    message: 'Categories berhasil didapatkan',
    data: {
      categories,
    },
  });
};

const getCategoryByIdHandler = async (request, response) => {
  const { id } = request.params;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  const category = await categoriesService.getCategoryById(id);

  if (!category) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Category berhasil didapatkan',
    data: category,
  });
};

const updateCategoryHandler = async (request, response) => {
  const { id } = request.params;
  const { name } = request.body;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  const category = await categoriesService.updateCategory(id, { name });

  if (!category) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Category berhasil diperbarui',
  });
};

const deleteCategoryHandler = async (request, response) => {
  const { id } = request.params;

  if (!isValidUUID(id)) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  const category = await categoriesService.deleteCategory(id);

  if (!category) {
    return response.status(404).json({
      status: 'failed',
      message: 'Category tidak ditemukan',
    });
  }

  return response.status(200).json({
    status: 'success',
    message: 'Category berhasil dihapus',
  });
};

export {
  addCategoryHandler,
  getAllCategoriesHandler,
  getCategoryByIdHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
};