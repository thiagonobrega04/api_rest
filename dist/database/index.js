"use strict"; function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _sequelize = require('sequelize'); var _sequelize2 = _interopRequireDefault(_sequelize);
var _databasecjs = require('../config/database.cjs'); var _databasecjs2 = _interopRequireDefault(_databasecjs);
var _Alunojs = require('../models/Aluno.js'); var _Alunojs2 = _interopRequireDefault(_Alunojs);
var _Userjs = require('../models/User.js'); var _Userjs2 = _interopRequireDefault(_Userjs);
var _Fotojs = require('../models/Foto.js'); var _Fotojs2 = _interopRequireDefault(_Fotojs);
// import { model } from 'mongoose';

const models = [_Alunojs2.default, _Userjs2.default, _Fotojs2.default];

const connetion = new (0, _sequelize2.default)(_databasecjs2.default);

models.forEach((model) => model.init(connetion));
models.forEach((model) => model.associate && model.associate(connetion.models));
