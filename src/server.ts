import express from "express";
import dotenv from 'dotenv'
import cors, { CorsOptions } from "cors";
import { connectDB } from "./config/db";
import projectRoutes from './routes/projectRoutes'
import authRoutes from './routes/authRoutes'
import morgan from "morgan";

connectDB()

const app = express()

// Configuración de CORS más permisiva para desarrollo
const corsConfig: CorsOptions = {
    origin: function(origin, callback){
        const whitelist = [process.env.FRONTEND_URL]
        if (!origin || whitelist.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}

app.use(cors(corsConfig))
//Logging
app.use(morgan('dev'))

//Leer datos de formularios
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use("/api/projects", projectRoutes)

export default app