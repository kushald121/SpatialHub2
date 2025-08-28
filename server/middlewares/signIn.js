import jwt from "jsonwebtoken";
// Login user and issue JWT after magic link verification
export async function loginUser({ email, password }) {
  // Find user by email
  const query = `SELECT * FROM users WHERE email = $1 AND provider = 'magiclink'`;
  const result = await pool.query(query, [email]);
  const user = result.rows[0];
  if (!user) throw new Error("User not found or not verified");

  // Check password
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error("Invalid password");

  // Issue JWT
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return { token, user: { id: user.id, email: user.email, name: user.name, avatar_url: user.avatar_url } };
}
import bcrypt from "bcrypt";
import pool from "../db/neon.js";
import sendMagicLinkEmail from "../utils/sendEmail.js";
import { generateAvatar } from "./avatar.js";
// Register OAuth user and generate avatar
export async function registerOAuthUser({ name, email, provider, provider_id, gender }) {
  const finalGender = gender || "MALE";
  const avatarUrl = generateAvatar(name, finalGender);

  const query = `
    INSERT INTO users (name, email, gender, avatar_url, provider, provider_id)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (email) DO UPDATE SET
      provider = EXCLUDED.provider,
      provider_id = EXCLUDED.provider_id,
      avatar_url = EXCLUDED.avatar_url
    RETURNING id, name, email, avatar_url, provider;
  `;

  const values = [name, email, finalGender, avatarUrl, provider, provider_id];
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function signupUser({ name, email, password, gender }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const avatarUrl = generateAvatar(name, gender);

  // Store user as "pending" until magic link verifies
  const query = `
    INSERT INTO users (name, email, password_hash, gender, avatar_url, provider)
    VALUES ($1, $2, $3, $4, $5, 'magiclink')
    ON CONFLICT (email) DO NOTHING
    RETURNING id, email, name, avatar_url;
  `;

  const values = [name, email, passwordHash, gender, avatarUrl];
  const result = await pool.query(query, values);

  if (!result.rows.length) {
    throw new Error("User already exists");
  }

  // Send magic link
  await sendMagicLinkEmail(email);

  return result.rows[0];
}
