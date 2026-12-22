import {styleText} from 'node:util'
import mongoose from 'mongoose'
import { on } from 'node:cluster'

async function ConnectDb() {
   try {
     mongoose.connection.on('connected', () => console.log(styleText(['blue', 'bold'], `✓ MongoDB Connected: `)));
     await mongoose.connect(process.env.MONGODB_URL!)
   } catch (error:any) {
     console.error(styleText(['red', 'bold'], `✗ MongoDB Connection Error: ${error.message}`))
   }
}

export default ConnectDb