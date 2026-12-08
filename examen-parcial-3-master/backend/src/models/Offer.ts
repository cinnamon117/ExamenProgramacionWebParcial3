import { DataTypes, type Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

export interface IOffer extends Model {
    id: number;
    name: string;
    code: string;
    discountPercentage: number;
    isUsed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const Offer = sequelize.define<IOffer>(
    "Offer",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        // unique: MySQL rechaza códigos repetidos, incluso entre cupones usados
        code: {
            type: DataTypes.STRING(6),
            allowNull: false,
            unique: true,
        },
        discountPercentage: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        isUsed: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
    },
    { timestamps: true },
);

export default Offer;
