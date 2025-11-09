'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Movies', [
      {
        name: 'Inception',
        type: 'movie',
        director: 'Christopher Nolan',
        budget: 160000000,
        location: 'Los Angeles',
        duration: 148,
        year: 2010,
        time: '02:28:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Breaking Bad',
        type: 'tv_show',
        director: 'Vince Gilligan',
        budget: 3000000,
        location: 'Albuquerque',
        duration: 47,
        year: 2008,
        time: '00:47:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'The Dark Knight',
        type: 'movie',
        director: 'Christopher Nolan',
        budget: 185000000,
        location: 'Chicago',
        duration: 152,
        year: 2008,
        time: '02:32:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Interstellar',
        type: 'movie',
        director: 'Christopher Nolan',
        budget: 165000000,
        location: 'Iceland',
        duration: 169,
        year: 2014,
        time: '02:49:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'The Godfather',
        type: 'movie',
        director: 'Francis Ford Coppola',
        budget: 6000000,
        location: 'New York',
        duration: 175,
        year: 1972,
        time: '02:55:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Stranger Things',
        type: 'tv_show',
        director: 'The Duffer Brothers',
        budget: 8000000,
        location: 'Atlanta',
        duration: 50,
        year: 2016,
        time: '00:50:00',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Game of Thrones',
        type: 'tv_show',
        director: 'David Benioff & D.B. Weiss',
        budget: 10000000,
        location: 'Northern Ireland',
        duration: 57,
        year: 2011,
        time: '00:57:00',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Movies', null, {});
  }
};
