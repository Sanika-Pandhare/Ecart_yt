// import { User } from "../models/usermodel.js";
// import bcrypt from "bcryptjs"
// import jwt from 'jsonwebtoken'
// import { verifyEmail } from "../emailverify/verifyEmail.js";
// import { verify } from "../controllers/userController.js"


// export const register = async (req, res) => {
//     try {

//         const { firstName, lastName, email, password } = req.body;

//         if (!firstName || !lastName || !email || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'All fields are required'
//             })
//         }

//         const user = await User.findOne({ email })

//         if (user) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'user already exists'
//             })
//         }
//        const hashedPassword = await bcrypt.hash(password,10)
//         const newUser = await User.create({
//             firstName,
//             lastName,
//             email,
//             password:hashedPassword
//         })
//         const token = jwt.sign({id:newUser._id}, process.env.JWT_SECRET, {expiresIn: "1d"})
//             verifyEmail(token,email)
//               newUser.token = token
//         await newUser.save()

//         return res.status(201).json({
//             success: true,
//             message: 'user registered successfully',
//             user: newUser
//         })

//     } catch (error) {

//         return res.status(500).json({
//             success: false,
//             message: error.message
//         })

//     }
// }

// export const verify =async(req,res)=>{
//     try{
//         const authHeader =req.headers.authorization
//         if(!authHeader || authHeader.startsWith("Bearer ")){
//         res.status(400).json({
//             success:false,
//             message:'autherization token is missing or invalid'
//         })
//       }
//          const token = authHeader.spilt(" ")[1]
//          let decoded
//          try{
//            const decoded = jwt.verify(token, process.env.JWT_SECRET)
//          }
//          catch(error){
//             if(error.name === "TokenExpiredError")
//             {
//                 return res.status(400).json({
//                     success:false,
//                     message:"The registration token has Expired"
//                 })
//             }
//               return res.status(400).json({
//                     success:false,
//                     message:"Token verification failed"
//               })
//          }
//          const user = await User.findById(decoded.id)
//          if(!user)
//          {
//             return res.status(400).json({
//                 success:false,
//                 message:'user not found'
//             })
//          }

//          user.token=null
//          user.isVerified=true
//          await user.save()
//          return res.status(200).json({
//             success:true,
//             message:" Email verified successfully"
//          })

//     }catch(error){
//         res.status(500).json({
//             success:false,
//             message:error.message
//         })
      
//     }
// }


import { User } from "../models/usermodel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

// ================= REGISTER =================
export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= VERIFY EMAIL =================
export const verify = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Email verified (dummy route)"
  });
};

// ================= RE-VERIFY =================
export const reVerify = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Reverification email sent (dummy)"
  });
};

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "10d" }
    );

    return res.status(200).json({
      success: true,
      message: `Welcome ${user.firstName}`,
      token,
      user
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= LOGOUT =================
export const logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};

// ================= FORGOT PASSWORD =================
export const forgotPassword = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "OTP sent (dummy)"
  });
};

// ================= VERIFY OTP =================
export const verifyOtp = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "OTP verified (dummy)"
  });
};

// ================= CHANGE PASSWORD =================
export const changePassword = async (req, res) => {
  try {
    const { newPassword, confirmPassword } = req.body;
    const { email } = req.params;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }

    if (!newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= ALL USERS =================
export const alluser = async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json({
      success: true,
      users
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= GET USER =================
export const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= UPDATE USER =================
export const updateUser = async (req, res) => {
  try {
    const userIdToUpdate = req.params.id;
    const loggedInUser = req.user;

    const { firstName, lastName, address, city, zipcode, phoneNo, role } = req.body;

    if (
      loggedInUser._id.toString() !== userIdToUpdate &&
      loggedInUser.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this profile"
      });
    }

    let user = await User.findById(userIdToUpdate);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    let profilePicUrl = user.profilePic;
    let profilePicPublicId = user.profilePicPublicId;

    if (req.file) {
      if (profilePicPublicId) {
        await cloudinary.uploader.destroy(profilePicPublicId);
      }

      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "profiles" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });

      profilePicUrl = uploadResult.secure_url;
      profilePicPublicId = uploadResult.public_id;
    }

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.address = address || user.address;
    user.city = city || user.city;
    user.zipcode = zipcode || user.zipcode;
    user.phoneNo = phoneNo || user.phoneNo;
    user.role = role || user.role;

    user.profilePic = profilePicUrl;
    user.profilePicPublicId = profilePicPublicId;

    const updatedUser = await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};