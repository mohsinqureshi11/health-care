import { body } from "express-validator";

export const validator = (method) => {
  switch (method) {
    case "registerValidation": {
      return [
        body("userName", "Username_is_Required").not().notEmpty(),
        body("email", "Email_is_Requird").not().notEmpty(),
        body("password", "Password_is_Required").not().notEmpty(),
        body("userRole", "User_Role_is_Reqiurd").not().notEmpty(),
      ];
    }


    default:
      return "Something went Wrong";
      break;
  }
};
