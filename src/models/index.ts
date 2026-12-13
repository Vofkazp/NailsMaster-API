import {sequelize} from '../config/db';
import ProfileModel from './Profile';
import UserModel from './User';
import ServiceModel from './Service';
import RecordModel from './Record';

const Profile = ProfileModel(sequelize);
const User = UserModel(sequelize);
const Service = ServiceModel(sequelize);
const Record = RecordModel(sequelize);

User.hasMany(Record, {
  foreignKey: 'userId',
  as: 'records',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});

Record.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

Service.hasMany(Record, {
  foreignKey: 'serviceId',
  as: 'records',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});

Record.belongsTo(Service, {
  foreignKey: 'serviceId',
  as: 'service',
});

export {
  sequelize,
  Profile,
  User,
  Service,
  Record,
};
