import Address from "../models/address.js";


//save Address
export const addAddress = async (req, res) => {
    try {
        const { userId, fullName, phone, addressLine, city, state, pinCode } = req.body;
        const existingAddress = await Address.findOne({ userId });
        if (existingAddress) {
            return res.status(400).json({ message: "Address already exists for this user" });
        }

        const address = new Address({
            userId,
            fullName,
            phone,
            addressLine,
            city,
            state,
            pinCode
        });
        await address.save();
        res.status(201).json({message:"Address saved successfully",address});
    } catch (error) {
        res.status(500).json({ message: "Error saving Address", error: error.message });
    }
};

// get address by user id 
export const getAddresses = async (req, res) => {
    try {
        const addresses = await Address.find({ userId: req.params.userId });
        res.json(addresses);
    } catch (error) {
        res.status(500).json({ message: "Error fetching Address", error: error.message });
    }
};

// update address
export const updateAddress = async (req, res) => {
    try {
        const { userId } = req.params;
        const { fullName, phone, addressLine, city, state, pinCode } = req.body;
        const address = await Address.findOneAndUpdate({ userId }, { fullName, phone, addressLine, city, state, pinCode }, { new: true });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.json({ message: "Address updated successfully", address });
    } catch (error) {
        res.status(500).json({ message: "Error updating Address", error: error.message });
    }
};

// delete address
export const deleteAddress = async (req, res) => {
    try {
        const { userId } = req.params;
        const address = await Address.findOneAndDelete({ userId });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.json({ message: "Address deleted successfully", address });
    } catch (error) {
        res.status(500).json({ message: "Error deleting Address", error: error.message });
    }
};