import { DataTypes, QueryInterface } from "sequelize";

module.exports = {
  async up(queryInterface: QueryInterface) {
    await queryInterface.addColumn("hotelservice", "rating", {
      type: DataTypes.DECIMAL(3, 2),
      allowNull: true,
      defaultValue: null,
    });

    await queryInterface.addColumn("hotelservice", "rating_count", {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeColumn("hotelservice", "rating_count");
    await queryInterface.removeColumn("hotelservice", "rating");
  },
};