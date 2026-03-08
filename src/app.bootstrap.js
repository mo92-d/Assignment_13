
import { port } from '../config/config.service.js'
import { GlobalErrorHandling, sendEmail } from './common/utils/index.js'
import { authenticationDB, connectRedis } from './DB/index.js'
import { authRouter, userRouter } from './modules/index.js'
import { resolve } from 'node:path'
import express from 'express'
import cors from 'cors'
async function bootstrap() {
    const app = express()
    //convert buffer data
    app.use(cors(), express.json())
    app.use('/uploads', express.static(resolve('../uploads/')))
    //DB
    await authenticationDB()
    await connectRedis()

    // await sendEmail({
    //     to: "mo7amed.m888@gmail.com",
    //     cc: ["mohamedmahmoud.dev92@gmail.com", "youseefahmed148@gmail.com"],
    //     bcc: ["mo7amedmahmoud@outlook.com"],
    //     subject: "TEST",
    //     html: "<h2>LOL</h2>",
    //     attachments:[{
    //         path:resolve('./data.txt'),
    //         filename:'dummy_text.txt'
    //     }]
    // })
    
    //application routing
    app.get('/', (req, res) => res.send('Hello World!'))
    app.use('/auth', authRouter)
    app.use('/user', userRouter)



    //invalid routing
    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })

    //error-handling
    app.use(GlobalErrorHandling)

    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}
export default bootstrap