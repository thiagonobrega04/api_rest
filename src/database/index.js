import Sequelize from 'sequelize';
import databaseConfig from '../config/database.cjs';
import Aluno from '../models/Aluno.js';
import User from '../models/User.js';
import Foto from '../models/Foto.js';
// import { model } from 'mongoose';

const models = [Aluno, User, Foto];

const connetion = new Sequelize(databaseConfig);

models.forEach((model) => model.init(connetion));
models.forEach((model) => model.associate && model.associate(connetion.models));
