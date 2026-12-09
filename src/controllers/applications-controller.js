
import { validate as isValidUUID } from 'uuid';
import * as applicationsService from '../services/applications-service.js';

const addApplication = async (request, response, next) => {
    try {
        const application = await applicationsService.addApplication(
            request.body,
        );

        return response.status(201).json({
            status: 'success',
            message: 'Application berhasil ditambahkan',
            data: {
                id: application.id,
            },
        });
    } catch (error) {
        return next(error);
    }
};

const getAllApplications = async (request, response, next) => {
    try {
        const applications = await applicationsService.getAllApplications();

        return response.status(200).json({
            status: 'success',
            message: 'Applications berhasil didapatkan',
            data: {
                applications,
            },
        });
    } catch (error) {
        return next(error);
    }
};

const getApplicationById = async (request, response, next) => {
    try {
        const { id } = request.params;

        if (!isValidUUID(id)) {
            return response.status(404).json({
                status: 'failed',
                message: 'Application tidak ditemukan',
            });
        }

        const application = await applicationsService.getApplicationById(id);

        return response.status(200).json({
            status: 'success',
            message: 'Application berhasil didapatkan',
            data: application,
        });
    } catch (error) {
        return next(error);
    }
};


const getApplicationsByUserId = async (request, response, next) => {
    try {
        const { userId } = request.params;

        if (!isValidUUID(userId)) {
            return response.status(200).json({
                status: 'success',
                message: 'Applications berhasil didapatkan',
                data: {
                    applications: [],
                },
            });
        }

        const applications =
            await applicationsService.getApplicationsByUserId(userId);

        return response.status(200).json({
            status: 'success',
            message: 'Applications berhasil didapatkan',
            data: {
                applications,
            },
        });
    } catch (error) {
        return next(error);
    }
};

const getApplicationsByJobId = async (request, response, next) => {
    try {
        const { jobId } = request.params;

        if (!isValidUUID(jobId)) {
            return response.status(200).json({
                status: 'success',
                message: 'Applications berhasil didapatkan',
                data: {
                    applications: [],
                },
            });
        }

        const applications =
            await applicationsService.getApplicationsByJobId(jobId);

        return response.status(200).json({
            status: 'success',
            message: 'Applications berhasil didapatkan',
            data: {
                applications,
            },
        });
    } catch (error) {
        return next(error);
    }
};


const updateApplicationStatus = async (request, response, next) => {
    try {
        const { id } = request.params;

        if (!isValidUUID(id)) {
            return response.status(404).json({
                status: 'failed',
                message: 'Application tidak ditemukan',
            });
        }

        await applicationsService.updateApplicationStatus(
            id,
            request.body.status,
        );

        return response.status(200).json({
            status: 'success',
            message: 'Application berhasil diperbarui',
        });
    } catch (error) {
        return next(error);
    }
};

const deleteApplication = async (request, response, next) => {
    try {
        const { id } = request.params;

        if (!isValidUUID(id)) {
            return response.status(404).json({
                status: 'failed',
                message: 'Application tidak ditemukan',
            });
        }

        await applicationsService.deleteApplication(id);

        return response.status(200).json({
            status: 'success',
            message: 'Application berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};

export {
    addApplication,
    getAllApplications,
    getApplicationById,
    getApplicationsByUserId,
    getApplicationsByJobId,
    updateApplicationStatus,
    deleteApplication,
};
