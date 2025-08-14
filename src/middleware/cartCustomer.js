const checkCustomerRole = (req, res, next) => {
    if (req.user.role === "Customer") {
        return next();
    }
    res.status(403).json({ message: "User is not a Customer" });
};

module.exports = {checkCustomerRole};
