import * as usersService from '../services/users-service.js';

const isValidUUID = (id) => {
    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    return uuidRegex.test(id);
};

const addUserHandler = async (request, response) => {
    const { name, email, password, role } = request.body;

    const user = await usersService.addUser({
        name,
        email,
        password,
        role,
    });

    return response.status(201).json({
        status: 'success',
        message: 'User berhasil ditambahkan',
        data: {
            id: user.id,
        },
    });
};

const getUserByIdHandler = async (request, response) => {
    const { id } = request.params;

    if (!isValidUUID(id)) {
        return response.status(404).json({
            status: 'failed',
            message: 'User tidak ditemukan',
        });
    }

    const user = await usersService.getUserById(id);

    if (!user) {
        return response.status(404).json({
            status: 'failed',
            message: 'User tidak ditemukan',
        });
    }

    return response.status(200).json({
        status: 'success',
        message: 'User berhasil didapatkan',
        data: user,
    });
};


const updateUserHandler = async (request, response, next) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(404).json({
        status: 'failed',
        message: 'User tidak ditemukan',
      });
    }

    const existingUser = await usersService.getUserById(id);

    if (!existingUser) {
      return response.status(404).json({
        status: 'failed',
        message: 'User tidak ditemukan',
      });
    }

    if (request.auth.id !== id) {
      return response.status(403).json({
        status: 'failed',
        message: 'You are not authorized to update this user',
      });
    }

    const updatedUser = await usersService.updateUser(id, request.body);

    return response.status(200).json({
      status: 'success',
      message: 'User berhasil diperbarui',
      data: updatedUser,
    });
  } catch (error) {
    return next(error);
  }
};


export { addUserHandler, getUserByIdHandler, updateUserHandler };
