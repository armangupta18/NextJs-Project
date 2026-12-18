// how is capaable to mongoDB - mongoose therefore import mongoose
import mongoose from 'mongoose'

// async because database is in other continent
export async function connect() {
    try {
        // two step process
        mongoose.connect(process.env.MONGO_URL!)
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log('MongoDB connected successfully');
        })

        connection.on('error', (err) => {
            console.log('MongoDB connected error. Please make sure that mongoDB is running. ' + err);
            process.exit();
        })
    } catch (error) {
        console.log('Something goes wrong!');
        console.log(error);
    }
}