import * as nodemailer from 'nodemailer'

export class EmailService {
   async sendEmail(email: string, subject: string, text: string) {
        try {

            let transsporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            service: process.env.EMAIL_SERVICE,
            port: Number(process.env.EMAIL_PORT),
            secure: Boolean(process.env.EMAIL_SECURE),
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
            })
            await transsporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: subject,
            text: text
            })
            console.log('Email sent successfully to ' + email)
        } catch (error) {
            console.log('Email sent to ' + email + ' failed: ' + error)
        }
    }

    async sendResetPasswordEmail(email: string, resetLink: string) {
        try {
           
        } catch (error) {
            console.log('Send reset password email to ' + email + ' failed: ' + error)
        }
    }
}