import type { User } from "./user.types";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

class UserModel {
  private users: User[] = [];

  findById(id: string) {
    return this.users.find((u) => u.id === id);
  }

  findByEmail(email: string) {
    return this.users.find((u) => u.email === email);
  }

  async createUser(username: string, email: string, password: string) {
    const found = this.users.find((u) => u.email === email);
    if (found) {
      return null;
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
    };
    this.users = [...this.users, newUser];
    return newUser;
  }
}

export default new UserModel();
