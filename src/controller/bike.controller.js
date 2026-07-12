const Bike= require('../model/bike.model');

const createBike = async (req, res) => {
    try {
        const bike = new Bike(req.body);
        await bike.save();
        res.status(201).json({
            success: true,
            message: 'Bike created successfully',
            data: bike  ,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating bike',
            data: error,
        });
    }
};

const getAllBikes = async (req, res) => {
    try {
        const bikes = await Bike.find();
        res.status(200).json({
            success: true,
            message: 'Bikes retrieved successfully',
            data: bikes,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error retrieving bikes',
            data: error,
        });
    }
};
const updateBike = async (req, res) => {
    try {
        const bike = await Bike.findByIdAndUpdate(req.params.id ,req.body, {new: true});
        if (!bike) {
            return res.status(404).json({
                success: false,
                message: 'Bike not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Bike updated successfully',
            data: bike,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating bike',
            data: error,
        });
    }
};
const deleteBike = async (req, res) => {
    try {
        const bike = await Bike.findByIdAndDelete(req.params.id);
        if (!bike) {
            return res.status(404).json({
                success: false,
                message: 'Bike not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Bike deleted successfully',
            data: bike,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error deleting bike',
            data: error,
        });
    }
};
module.exports = {
    createBike,
    getAllBikes,
    updateBike,
    deleteBike
};
