
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const dotEnv = require('dotenv')
dotEnv.config()

const dns = require('dns')
dns.setServers(['1.1.1.1', '8.8.8.8'])

const createAdmin = async () => {
    try{
        console.log("Script started")
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected")

        const exists = await User.findOne({role:"admin"});
        if(exists){
            console.log("Admin already exists")
            await mongoose.connection.close();
            return;
        }

        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD,10);
        const admin = await User.create({
            name:process.env.ADMIN_NAME,
            email:process.env.ADMIN_EMAIL,
            password: hashedPassword,
            role:"admin"
        })
        console.log("Admin created successfully",admin.email)

        await mongoose.connection.close();
        console.log("DB connection closed")
    }catch(error){
        console.log(error.message)
        await mongoose.connection.close();
        process.exit(1)

    }
}

createAdmin();