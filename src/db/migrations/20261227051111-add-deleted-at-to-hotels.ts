import { DataTypes, QueryInterface } from "sequelize";

module.exports = {
  async up (queryInterface:QueryInterface) {
  await queryInterface.addColumn('hotelservice',"deleted_at",{
  type:DataTypes.DATE,
  allowNull: true,
  defaultValue: null,
  })
  },

  async down (queryInterface:QueryInterface) {
   await queryInterface.removeColumn("hotelservice","deleted_at");
  }
};
