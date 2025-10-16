import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "./prisma-client/client.js";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const registerUser = async (req, res) => {
  const { email, name, password } = req.body;

  if (!email || !name || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const hashPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashPassword,
        name,
      },
    });

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
    });
  } catch (err) {
    console.error("Registration error:", err);

    if (err.code === "P2002" && err.meta?.target?.includes("email")) {
      return res.status(400).json({ error: "Email is already in use." });
    }

    return res
      .status(500)
      .json({ error: "Server error occurred during registration." });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "email or password missing." });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "email not found." });
    }

    const passwordValidation = await bcrypt.compare(password, user.password);
    if (!passwordValidation) {
      return res.status(401).json({ error: "Wrong password." });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || "very_secret_token",
      { expiresIn: "8h" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error occurred during login." });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body; // ID token from client
    if (!credential) {
      return res.status(400).json({ error: "missing credential" });
    }

    // Verify ID token using Google library
    console.log("Received credential (len):", credential?.length);
    // avoid logging entire token
    console.log("Credential start:", credential?.slice(0, 20) + "...");

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    console.log("Verified Google payload:", {
      email: payload?.email,
      name: payload?.name,
    });

    const email = payload.email;
    const name = payload.name || payload.email.split("@")[0];

    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: { email, name, password: "google_oauth" },
      });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || "very_secret_token",
      { expiresIn: "8h" }
    );

    res.json({ token, user });
  } catch (err) {
    console.error(
      "Google login error:",
      err && (err.stack || err.message || err)
    );
    // expose underlying message for easier debugging during development
    res
      .status(500)
      .json({ error: "Google login failed", details: err?.message });
  }
};
