import { DataTypes, Model } from "sequelize";
import { sequelize } from "../configs/db.config";

export class ChatMember extends Model {
  public id!: number;
  public chatId!: number;
  public userId!: number;
}

ChatMember.init(
  {
    id: {
      type: DataTypes.INTEGER,
      
      autoIncrement: true,
      primaryKey: true,
    },
    chatId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ChatMember",
    tableName: "chat_member",
    timestamps: true,
  },
);

export default ChatMember;
