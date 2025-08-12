import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/Users.js";

dotenv.config();

const createDefaultUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const username = "admin";
    const password = "123456";

    // Gera hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Verifica se já existe
    const existing = await User.findOne({ username });
    if (existing) {
      console.log("Usuário já existe!");
    } else {
      await User.create({ username, password: hashedPassword });
      console.log(`Usuário criado: ${username} / ${password}`);
    }

    mongoose.connection.close();
  } catch (err) {
    console.error("Erro ao criar usuário:", err);
    process.exit(1);
  }
};

createDefaultUser();
