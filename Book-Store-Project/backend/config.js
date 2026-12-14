export const PORT = Number(process.env.PORT || 5555);
export const mongoDBURL = process.env.MONGO_URI;
if (!mongoDBURL) throw new Error('Set MONGO_URI before starting the server.');
