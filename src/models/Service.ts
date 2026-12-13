import {CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize} from 'sequelize';

export class Service extends Model<
    InferAttributes<Service>,
    InferCreationAttributes<Service>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare description: string | null;
  declare duration: number;
  declare price: number;
}

export default (sequelize: Sequelize) => {
  Service.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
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
  }, {
    sequelize,
    tableName: 'services',
    timestamps: false,
  });

  return Service;
};
