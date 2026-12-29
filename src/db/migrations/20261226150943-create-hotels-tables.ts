
import { QueryInterface } from "sequelize"
import {Sequelize} from "sequelize"
import { DataTypes } from 'sequelize';
module.exports = {
  async up (queryInterface:QueryInterface, Sequelize:Sequelize) {
     await queryInterface.createTable('hotelservice',{
      id :{
          type :DataTypes.INTEGER,
           autoIncrement: true,
            primaryKey: true,
            allowNull: false
      },
   name:{
       type:DataTypes.STRING,
       allowNull:false 
   },
   address:{
    type:DataTypes.STRING,
    allowNull:false 
   },
     location:{
    type:DataTypes.STRING,
    allowNull:false 
   },
   created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
},

updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: Sequelize.literal("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
}
     })
  },

  async down (queryInterface:QueryInterface, Sequelize:Sequelize) {
     await queryInterface.dropTable('hotelservice');
     
  }
};
