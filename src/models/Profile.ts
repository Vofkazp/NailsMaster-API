import {
  DataTypes,
  Model,
  Sequelize,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "sequelize";

export class Profile extends Model<
    InferAttributes<Profile>,
    InferCreationAttributes<Profile>
> {
  declare id: CreationOptional<number>;
  declare avatar: string | null;
  declare name: string;
  declare surname: string;
  declare profession: string;
  declare phone: string;
  declare password: string;
  declare refreshToken: string | null;
  declare dataSaveToken: number | null;
}

export default (sequelize: Sequelize) => {
  Profile.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        avatar: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        surname: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        profession: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        phone: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true
        },
        password: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        refreshToken: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        dataSaveToken: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
      },
      {
        sequelize,
        tableName: "profile",
        timestamps: false,
      }
  );

  return Profile;
};
