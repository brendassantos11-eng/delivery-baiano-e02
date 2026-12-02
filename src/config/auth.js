export const authConfig = {
secret: process.env.JWT_SECRET || 'delivery-baiano-secreto-2026',
expiresIn: '1d',
};

export default authConfig;