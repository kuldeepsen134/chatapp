import { DataTypes, Model } from "sequelize";
import { sequelize } from "../configs/db.config";

export class Chat extends Model {
 public id!: number;
}

Chat.init(
 {
  id:{
   type:DataTypes.INTEGER,
   autoIncrement:true,
   primaryKey:true
  }
 },
 { sequelize, tableName:"chats" }
)