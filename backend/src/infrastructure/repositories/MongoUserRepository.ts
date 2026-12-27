// Holds the MongoDB user repository.

import User, { IUser } from "../../models/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";

export class MongoUserRepository implements IUserRepository {
  async create(userData: Partial<IUser>): Promise<IUser> {
    return await User.create(userData);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email: email.toLowerCase() })
      .select("+password")
      .exec();
  }

  async findById(id: string): Promise<IUser | null> {
    return await User.findById(id).exec();
  }

  async findAll(): Promise<IUser[]> {
    return await User.find().exec();
  }

  async update(
    id: string,
    data: Partial<IUser>
  ): Promise<IUser | null> {
    return await User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec();
  }

  async delete(id: string): Promise<IUser | null> {
    return await User.findByIdAndDelete(id).exec();
  }
}

