// backend/controllers/electricianController.js
const Electrician = require('../models/Electrician');

// @desc    Get all electricians
// @route   GET /api/electricians
// @access  Public
const getElectricians = async (req, res) => {
  try {
    const { specialization, city, minRating, available } = req.query;
    
    let filter = {};
    
    if (specialization) {
      filter.specialization = { $regex: specialization, $options: 'i' };
    }
    
    if (city) {
      filter['address.city'] = { $regex: city, $options: 'i' };
    }
    
    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }
    
    if (available !== undefined) {
      filter.available = available === 'true';
    }
    
    const electricians = await Electrician.find(filter);
    res.json(electricians);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single electrician
// @route   GET /api/electricians/:id
// @access  Public
const getElectricianById = async (req, res) => {
  try {
    const electrician = await Electrician.findById(req.params.id);

    if (electrician) {
      res.json(electrician);
    } else {
      res.status(404).json({ message: 'Electrician not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a electrician
// @route   POST /api/electricians
// @access  Private/Admin
const createElectrician = async (req, res) => {
  try {
    const electrician = new Electrician(req.body);
    const createdElectrician = await electrician.save();
    res.status(201).json(createdElectrician);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a electrician
// @route   PUT /api/electricians/:id
// @access  Private/Admin
const updateElectrician = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      specialization,
      experience,
      address,
      licenseNumber,
      rating,
      hourlyRate,
      available,
      description,
    } = req.body;

    const electrician = await Electrician.findById(req.params.id);

    if (electrician) {
      electrician.name = name || electrician.name;
      electrician.email = email || electrician.email;
      electrician.phone = phone || electrician.phone;
      electrician.specialization = specialization || electrician.specialization;
      electrician.experience = experience || electrician.experience;
      electrician.address = address || electrician.address;
      electrician.licenseNumber = licenseNumber || electrician.licenseNumber;
      electrician.rating = rating || electrician.rating;
      electrician.hourlyRate = hourlyRate || electrician.hourlyRate;
      electrician.available = available !== undefined ? available : electrician.available;
      electrician.description = description || electrician.description;

      const updatedElectrician = await electrician.save();
      res.json(updatedElectrician);
    } else {
      res.status(404).json({ message: 'Electrician not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a electrician
// @route   DELETE /api/electricians/:id
// @access  Private/Admin
const deleteElectrician = async (req, res) => {
  try {
    const electrician = await Electrician.findById(req.params.id);

    if (electrician) {
      await electrician.remove();
      res.json({ message: 'Electrician removed' });
    } else {
      res.status(404).json({ message: 'Electrician not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getElectricians,
  getElectricianById,
  createElectrician,
  updateElectrician,
  deleteElectrician,
};