import order from "../models/order.js";
import Cart from "../models/cart.js";
import Product from "../models/product.js";
import Address from "../models/address.js";

// Place Order
export const placeOrder = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { addressId } = req.body;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        const addressDoc = await Address.findById(addressId);
        if (!addressDoc) {
            return res.status(400).json({ message: "Selected address not found" });
        }

        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }));
        const totalAmount = orderItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        
        for (let item of cart.items) {
            const product = await Product.findById(item.productId._id);
            if (!product || product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${item.productId.name || item.productId._id}` });
            }
        }

        for (let item of cart.items) {
            await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
        }

        const newOrder = new order({
            user: userId,
            items: orderItems,
            address: {
                fullName: addressDoc.fullName,
                phone: addressDoc.phone,
                addressLine: addressDoc.addressLine,
                city: addressDoc.city,
                state: addressDoc.state,
                pinCode: addressDoc.pinCode
            },
            totalAmount,
            paymentMethod: 'COD'
        });

        await Cart.findOneAndUpdate({ userId }, { items: [] });
        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully", order: newOrder });
    } catch (error) {
        res.status(500).json({ message: "Error placing order", error: error.message });
    }
}

// Get orders for authenticated user
export const getUserOrders = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const orders = await order.find({ user: userId }).populate('items.productId').sort({ createdAt: -1 });

        res.json({ orders });
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error: error.message });
    }
}

// Get single order by ID (user or admin)
export const getOrderById = async (req, res) => {
    try {
        const { orderId } = req.params;
        const userId = req.user?.id;

        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const orderDoc = await order.findById(orderId).populate('items.productId');

        if (!orderDoc) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Users can only see their own orders (unless admin)
        if (orderDoc.user.toString() !== userId && req.user?.role !== 'admin') {
            return res.status(403).json({ message: "Access denied" });
        }

        res.json({ order: orderDoc });
    } catch (error) {
        res.status(500).json({ message: "Error fetching order", error: error.message });
    }
}

// Cancel order (user only)
export const cancelOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { reason } = req.body;
        const userId = req.user?.id;

        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const orderDoc = await order.findById(orderId);

        if (!orderDoc) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Users can only cancel their own orders
        if (orderDoc.user.toString() !== userId) {
            return res.status(403).json({ message: "Access denied" });
        }

        // Cannot cancel if already cancelled or delivered
        if (orderDoc.isCancelled) {
            return res.status(400).json({ message: "Order is already cancelled" });
        }

        if (orderDoc.status === 'Delivered' || orderDoc.status === 'Shipped') {
            return res.status(400).json({ message: `Cannot cancel order with status: ${orderDoc.status}` });
        }

        // Restore product stock
        for (let item of orderDoc.items) {
            await Product.findByIdAndUpdate(item.productId, { $inc: { stock: item.quantity } });
        }

        // Update order
        orderDoc.isCancelled = true;
        orderDoc.status = 'Cancelled';
        orderDoc.cancellationReason = reason;
        orderDoc.cancelledAt = new Date();
        orderDoc.statusHistory.push({
            status: 'Cancelled',
            timestamp: new Date(),
            note: reason
        });

        await orderDoc.save();

        res.json({ message: "Order cancelled successfully", order: orderDoc });
    } catch (error) {
        res.status(500).json({ message: "Error cancelling order", error: error.message });
    }
}

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status, note } = req.body;

        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Admin only" });
        }

        const validStatuses = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const orderDoc = await order.findById(orderId);

        if (!orderDoc) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (orderDoc.isCancelled) {
            return res.status(400).json({ message: "Cannot update cancelled order" });
        }

        // Add to status history
        orderDoc.statusHistory.push({
            status: status,
            timestamp: new Date(),
            note: note || ''
        });

        orderDoc.status = status;
        await orderDoc.save();

        res.json({ message: "Order status updated", order: orderDoc });
    } catch (error) {
        res.status(500).json({ message: "Error updating order status", error: error.message });
    }
}

// Get all orders (admin only)
export const getAllOrders = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Admin only" });
        }

        const orders = await order.find()
            .populate('user', 'name email')
            .populate('items.productId', 'title price')
            .sort({ createdAt: -1 });

        res.json({ orders });
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error: error.message });
    }
}