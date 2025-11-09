'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Movies', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      name: { type: Sequelize.STRING, allowNull: false },
      type: { type: Sequelize.ENUM('movie','tv_show'), allowNull: false, defaultValue: 'movie' },
      director: { type: Sequelize.STRING, allowNull: false },
      budget: { type: Sequelize.FLOAT, allowNull: false, defaultValue: 0 },
      location: { type: Sequelize.STRING, allowNull: false, defaultValue: '' },
      duration: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      year: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      time: { type: Sequelize.TIME, allowNull: false, defaultValue: '00:00:00' },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Movies');
  }
};
