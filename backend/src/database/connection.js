import  mongoose from 'mongoose';

const connectDB = async(mongoUri) => {
    if(!mongoUri){
        throw new Error('ONGODB_URI is requerid');
    }

    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB')
};

export default connectDB;