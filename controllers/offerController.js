import Offer from '../models/Offer.js';

export const createOffer = async (req, res) => {
  try {
    // Delete previous offers if you only want ONE active popup at a time
    await Offer.deleteMany({}); 
    const newOffer = new Offer(req.body);
    await newOffer.save();
    res.status(201).json(newOffer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getActiveOffer = async (req, res) => {
  try {
    const today = new Date();
    // Only find offers where today's date is less than the expiry date
    const offer = await Offer.findOne({ 
      expiresAt: { $gt: today },
      isActive: true 
    });
    res.status(200).json(offer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};