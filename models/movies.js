import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Movies extends Model {
    static associate(models) {
    }
  }

  Movies.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Name is required" },
          len: { args: [1, 255], msg: "Name length must be 1‑255 characters" }
        }
      },
      type: {
        type: DataTypes.ENUM('movie','tv_show'),
        allowNull: false,
        validate: {
          isIn: { args: [['movie','tv_show']], msg: "Type must be either 'movie' or 'tv_show'" }
        }
      },
      director: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Director is required" }
        }
      },
      budget: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
          isFloat: { msg: "Budget must be a number" },
          min: { args: [0], msg: "Budget must be ≥ 0" }
        }
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Location is required" }
        }
      },
      duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: "Duration must be an integer" },
          min: { args: [1], msg: "Duration must be at least 1 minute" }
        }
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: "Year must be an integer" },
          min: { args: [1888], msg: "Year must be a realistic value" }
        }
      },
      time: {
        type: DataTypes.TIME,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Time is required" }
        }
      },
   
    },
    {
      sequelize,
      modelName: 'Movies',
      validate: {
        validDurationForType() {
          if (this.type === 'tv_show' && this.duration > 300) {
            throw new Error("TV show duration seems too long (over 300 mins)");
          }
        }
      }
    }
  );

  return Movies;
};
