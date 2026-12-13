import {CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize} from 'sequelize';

export class Record extends Model<
    InferAttributes<Record>,
    InferCreationAttributes<Record>
> {
  declare id: CreationOptional<number>;
  declare userId: number;
  declare serviceId: number;
  declare clientName: string;
  declare clientPhone: string;
  declare serviceName: string;
  declare serviceDescription: string | null;
  declare duration: number;
  declare price: number;
  declare recordDate: string;
  declare recordTime: string;
  declare createdAt: string;
}

export default (sequelize: Sequelize) => {
  return sequelize.define('Record', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    serviceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    clientName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    clientPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    serviceName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    serviceDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    recordDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    recordTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'records',
    timestamps: false,
  });
};
