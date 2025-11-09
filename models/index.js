import fs from 'fs';
import path from 'path';
import { Sequelize, DataTypes } from 'sequelize';
import { fileURLToPath, pathToFileURL } from 'url';
import process from 'process';
import configFile from '../config/config.json' assert { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const env = process.env.NODE_ENV || 'development';
const config = configFile[env];

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

const db = {};

const modelsDir = __dirname;

console.log('Loading models from:', modelsDir);

const files = fs.readdirSync(modelsDir).filter(file => {
  return file.endsWith('.js') && file !== path.basename(__filename);
});

for (const file of files) {
  const filePath = path.join(modelsDir, file);
  const fileUrl = pathToFileURL(filePath).href;
  const { default: modelDef } = await import(fileUrl);
  const model = modelDef(sequelize, DataTypes);
  db[model.name] = model;
}

// Run associations
for (const modelName of Object.keys(db)) {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
