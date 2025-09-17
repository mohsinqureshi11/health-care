    import userModel from "../../model/user.js";
    import { getMessage } from "../../helper/common/helper.js";
    import { validationResult } from "express-validator";
    import bcrypt from "bcrypt";
    import { emailExists, getUserByEmail,getUserById } from "./service.js";
    import { createJwtToken } from "../../helper/common/helper.js";
    import userResponse from "../../response/userResponse.js";
    import mongoose from "mongoose";
    import path from "path";
    import fs from "fs";



    //user register
    export const userRegister = async (req, res) => {
    try {
        const { language='en', userName, email, password, userRole } = req.body;

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
        return res.send({
            status: true,
            message: await getMessage(language, "Please_Fill_The_All_The_Field" ),
        });
        }

        let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(email)) {
        return res.send({
            status: false,
            message: await getMessage(language,"Invalid_Email_Address"),
        });
        }

        const lowerEmail = email.toLowerCase();

        const checkEmail = await emailExists(lowerEmail);

        if (checkEmail) {
        return res.send({
            status: false,
            message: await getMessage(language,"Email_Already_Exist"),
        });
        }

        const image = req.file ? req.file.filename : null;

        const userObj = new userModel({
        userName: userName,
        email: email,
        password: bcrypt.hashSync(password, 10),
        userRole: userRole,
        profileImage: image,
        });

        const userSave = await userObj.save();

        if (userSave) {
        return res.status(200).send({
            status: true,
            message: await getMessage(language,"User_Register_Success"),
        });
        }

        return res.send({
        status: false,
        message: await getMessage(language,"Feild_To_Register_User"),
        });
    } catch (error) {
        return res.send({
        status: false,
        message: error.message,
        });
    }
    };

    //user Login

    export const userLogin = async (req, res) => {
    try {
        const { language='en'  , email, password } = req.body;

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).send({
            status: false,
            message: await getMessage(language, "Please_Fill_The_All_The_Field" ),
        });
        }

        const checkUser = await getUserByEmail(email.toLowerCase());

        if (!checkUser) {
        return res.status(404).send({
            status: false,
            message: await getMessage(language, "User_Does_Not_Exist"),
        });
        }

        if (bcrypt.compareSync(password, checkUser.password)) {
        const token = await createJwtToken({ id: checkUser._id });

        return res.status(200).send({
            status: true,
            message: await getMessage(language, "User_Login_Success"),
            token: token,
            data: new userResponse(checkUser),
        });
        } else {
        return res.status(400).send({
            status: false,
            message: await getMessage(language, "Invalid_Email_Password"),
        });
        }
    } catch (error) {
        return res.send({
        status: false,
        message: error.message,
        });
        
    }
    };



    //get userDetails

    export const getUserDetails = async(req,res) => {
        try{
            const language = req.headers["language"] || "en"; // ✅ Fix here
            const userId = req.user.id;

            const getUserData = await getUserById(userId);

            if(getUserData){
                return res.send({
                    status:true,
                    message: await getMessage(language,"Get_User_Details_Success"),
                    data: new userResponse(getUserData)
                })
            }

            return res.send({
                status:false,
                message: await getMessage(language, "Data_Not_Found"),
            })
        }
        catch(error){
            return res.send({
                status:false,
                message: error.message
            })
        }
    }



    // change password

    export const changePassword = async(req, res) => {
        try{
            const language = req.headers["language"] || "en"; // ✅ Fix here

            const {oldPassword, newPassword} = req.body;

            const userId = req.user.id;

            const userdata = await getUserById(userId);

            if(!userdata){
                return res.status(404).send({
                    status:false,
                    message: await getMessage(language, "User_Not_Found")
                })
            }

            //check if old password is correct 
            const isMatch = bcrypt.compareSync(oldPassword, userdata.password);
            if(!isMatch){
                return res.status(400).send({
                    status:false,
                    message:await getMessage(language,"Old_Password_Incorrect"),
                })
            }

            //update new passwrod in DB
            await userModel.updateOne(
                {_id:userId},
                {
                    $set : {
                        password:bcrypt.hashSync(newPassword,10)
                    }
                }
            )
            res.status(200).send({
                status:true,
                message:await getMessage(language,"Password_Chnage_Success"),
            })

        }
        catch(error){
            res.status(500).send({
                status:false,
                message: error.message
            })
        }
    }



    //EditProfile

export const editProfile = async (req, res) => {
  try {
    const { language = "en", userName } = req.body;
    const userId = req.user.id;

    const getUserData = await getUserById(userId);
    if (!getUserData) {
      return res.send({ status: false, message: await getMessage(language, "Field_Update_User_Details") });
    }

    // ✅ Delete old image if new uploaded
    let updatedFields = { userName };
    if (req.file) {
      if (getUserData.profileImage) {
        const oldPath = path.join("assets/profile", getUserData.profileImage);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updatedFields.profileImage = req.file.filename;
    }

    const updateData = await userModel.findOneAndUpdate(
      { _id: userId },
      { $set: updatedFields },
      { new: true }
    );

    return res.status(200).send({
      status: true,
      message: await getMessage(language, "Update_User_Details"),
      data: new userResponse(updateData),
    });

  } catch (error) {
    return res.send({ status: false, message: error.message });
  }
};

