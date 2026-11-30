const { default: mongoose } = require("mongoose");
const { nigeriaStates } = require("../common/constants.common");
const { throwError } = require("../middlewares/error.handler.middleware");
const successResponse = require("../middlewares/success.response.handler");
const ninService = require("../services/nin.service");
const { isValidDateOfBirth } = require("../utils/nin.utils");
const mailService = require("../services/mail.service");

const ninController = {
  async getAllNins(_, res) {
      // #swagger.tags = ['Nins']
    // #swagger.summary = 'Get all nins'
    // #swagger.description = 'Get all nins'
    const nins = await ninService.fetchAllNins();
    return successResponse(res, "All Nins", 200, { nins });
  },
  async verifyNin(req, res, next) {
     // #swagger.tags = ['Nins']
    // #swagger.summary = 'Verify nin by number'
    // #swagger.description = 'Verify nin by number and return both user and nin information'
    const {nin} = req.params;
    if (isNaN(nin) || nin.length < 11 || nin.length > 11) {
      return next(throwError("Invalid nin number", 400));
    }
    const ninNumber = Number(nin);
    const {error, code, user, nin:userNin} = await ninService.verifyNin(ninNumber);
    if (error) return next(throwError(error, code));
    return successResponse(res, "Nin found", 200, {nin: userNin, user});
  },
  // async getNinByNinNumber(req, res, next) {
  //     // #swagger.tags = ['Nins']
  //   // #swagger.summary = 'Get Nin by nin number'
  //   // #swagger.description = 'Gets Nin by nin number'
  //   const { nin } = req.params;
  //   if (isNaN(nin)) {
  //     return next(throwError("Invalid nin number", 400));
  //   }
  //   const ninNumber = Number(nin);
  //   const { userNin, error } = await ninService.findNinByNumber(ninNumber);
  //   if (error) return next(throwError(error, 404));
  //   return successResponse(res, "Nin found", 200, { nin: userNin });
  // },
  async createNinForUser(req, res, next) {
    // #swagger.tags = ['Nins']
    // #swagger.summary = 'Create Nin for user'
    // #swagger.description = 'Create Nin for user'
    const {
      firstName,
      middleName,
      lastName,
      email,
      gender,
      phoneNumber,
      homeAddress,
      dateOfBirth,
      stateOfOrigin,
    } = req.body;

    const emailRegex = /^\S+@\S+\.\S+$/;
    const phoneNumberRegex = /^0\d{10}$/;

    if (
      !email ||
      !firstName ||
      !lastName ||
      !gender ||
      !phoneNumber ||
      !homeAddress ||
      !dateOfBirth ||
      !stateOfOrigin
    ) {
      return next(throwError("All fields are required", 400));
    }

    if (!emailRegex.test(email)) {
      return next(throwError("Invalid email address", 400));
    }

    if (!["male", "female"].includes(gender)) {
      return next(
        throwError("Invalid gender. Only male or female is allowed", 400),
      );
    }

    if (!isValidDateOfBirth(dateOfBirth)) {
      return next(
        throwError(
          "Invalid date of birth format, Valid format is DD/MM/YYYY",
          400,
        ),
      );
    }

    if (phoneNumber.length > 11 || phoneNumber.length < 11) {
      return next(throwError("Phone number must be 11 digits", 400));
    }

    if (!phoneNumber.startsWith("0")) {
      return next(throwError("Phone number must start with 0", 400));
    }

    if (!phoneNumberRegex.test(phoneNumber)) {
      return next(throwError("Invalid Phone number", 400));
    }

    if (!nigeriaStates.includes(stateOfOrigin.toLowerCase())) {
      return next(
        throwError(
          `Invalid state provided. Only the following states are allowed: ${nigeriaStates.join(", ")}`,
          400,
        ),
      );
    }

    const session = await mongoose.startSession();
    session.startTransaction();
    let createdNinInfo;
    try {
      const { error, info, code } = await ninService.createNinUser(
        {
          email,
          firstName,
          middleName,
          lastName,
          gender,
          phoneNumber,
          homeAddress,
          dateOfBirth,
          stateOfOrigin,
        },
        session,
      );

     if (error) {
      await session.abortTransaction();
      return next(throwError(error, code))
    };
     
      await session.commitTransaction();
      createdNinInfo = info;
     
    } catch (error) {
      if (session.inTransaction()) {
        await session.abortTransaction();
      }
      console.log("Unable to create nin for user", error);
      return next(throwError("Unable to create nin at the moment"));
    } finally {
      await session.endSession();
    }

    // Send mail after the transaction is completely done
    try {
       // Send mail for nin creation
      await mailService.send.ninCreationMail(
        createdNinInfo.email,
        `
        <p>Dear <b>${createdNinInfo.firstName}</b>,</p>
        <p>Your NIN has been created successfully</p>
        <p>NIN: <b>${createdNinInfo.nin}</b></p>
        <br>
        <br>
        <p>If you did not initiate this. kindly reach out to admin@nextbank.com</p>
        <p>Made with ❤️ by Next Bank &copy; ${new Date().getFullYear()}</p>
        `
      )
    } catch(mailError) {
      console.log("Nin created, but failed to send email:", mailError);
    }
    const plainInfo = createdNinInfo.toObject() ? createdNinInfo.toObject() : createdNinInfo;
    return successResponse(res, "Nin created successfully", 201, { ...plainInfo });
  },

};

module.exports = ninController;
