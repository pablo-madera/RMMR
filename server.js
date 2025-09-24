import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoint para recibir datos del formulario
app.post("/contacto", async (req, res) => {
    const { nombre, email, asunto, mensaje } = req.body;

    // Configura tu cuenta de correo
    let transporter = nodemailer.createTransport({
        service: "gmail", // o Outlook, Yahoo, etc.
        auth: {
            user: "tucorreo@gmail.com", // tu correo
            pass: "tu_contraseña_de_app" // contraseña de aplicación, no tu contraseña normal
        }
    });

    let mailOptions = {
        from: email,
        to: "destino@dominio.com", // correo que recibirá los mensajes
        subject: asunto || "Mensaje desde la página de contacto",
        text: `Nombre: ${nombre}\nEmail: ${email}\nMensaje:\n${mensaje}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ mensaje: "Correo enviado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al enviar el correo", error });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
