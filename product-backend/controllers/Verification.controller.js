import User from "../models/User.model.js";

import { error, success } from "../constants.js";
import VerificationModel from "../models/Verification.model.js";
import {
  VERIFF_BASE_URL,
  VERIFF_DECISION_WEB_HOOK_URL,
} from "../urls/veriff.js";
import request from "request";
import crypto from "crypto";

const auth_key = process.env.VERIFF_TEST_PUBLIC_API_KEY;
const private_key = process.env.VERIFF_TEST_PRIVATE_API_KEY;

const getHMACSignature = (key1, key2) => {
  const HMAC_SIGNATURE = crypto
    .createHmac("sha256", key1)
    .update(Buffer.from(key2, "utf8"))
    .digest("hex")
    .toLowerCase();

  return HMAC_SIGNATURE;
};

const getSessionDetail = async (sessionId) => {
  // create a HMAC signature key using private key and session id
  const HMAC_SIGNATURE = getHMACSignature(private_key, sessionId);

  var options = {
    method: "GET",
    url: `${VERIFF_BASE_URL}/v1/sessions/${sessionId}/decision`,
    headers: {
      "Content-Type": "application/json",
      "X-AUTH-CLIENT": auth_key,
      "X-HMAC-SIGNATURE": HMAC_SIGNATURE,
    },
  };

  try {
    const response = new Promise((resolve, reject) => {
      request(options, function (error, response, body) {
        if (error) {
          throw new Error("VERIFF_SESSION_FAILED");
        }
        resolve(body);
      });
    });

    const _r = await response;

    // covert string response to json

    const JSONResponse = JSON.parse(_r);

    return JSONResponse;
  } catch (error) {
    return Promise.reject();
  }
};

const createVeriffSession = async (req, res) => {
  try {
    const firstName = req.params.firstName;
    const lastName = req.params.lastName;
    const _id = req.user;

    const isDoc = await VerificationModel.findOne({
      user: req.user,
    });

    if (isDoc) {
      // check the status of the session

      const sessionInfo = await getSessionDetail(isDoc.sessionId);

      // if status is success
      if (sessionInfo.status === "success") {
        // send code as 201 for null verification object. Just to let user know that we have their documents.
        if (sessionInfo.verification === null) {
          return res
            .status(201)
            .json({ id: isDoc.sessionId, url: isDoc.sessionUrl });
        }

        let _code = sessionInfo.verification?.code;

        if (_code === 9001) {
          // It means that the person has been verified. So update record in user db

          let filter = {
            _id: req.user,
          };
          const update = {
            documentsStatus: "VERIFIED",
          };

          await User.findOneAndUpdate(filter, update);

          // if verification is a success, send mail

          // await sendMail({
          //   userName: `${user.first_name} ${user.last_name}`,
          //   userEmail: user.email,
          //   useCase: "VERIFICATION_SUCCESS",
          // });

          return res.status(201).json({
            code: _code,
          });
        }
      }
    }

    // create a new session

    // get date is ISO string
    let ISODate = new Date();

    let body = {
      verification: {
        callback: "https://veriff.com",
        person: {
          firstName: firstName,
          lastName: lastName,
          idNumber: _id,
        },
        vendorData: _id,
        timestamp: ISODate.toISOString(),
      },
    };

    // convert body to string
    const bodyAsString = JSON.stringify(body);

    // create a HMAC signature key using private key and stringified body
    const HMAC_SIGNATURE = getHMACSignature(private_key, bodyAsString);

    var options = {
      method: "POST",
      url: `${VERIFF_BASE_URL}/v1/sessions/`,
      headers: {
        "Content-Type": "application/json",
        "X-AUTH-CLIENT": auth_key,
        "X-HMAC-SIGNATURE": HMAC_SIGNATURE,
      },
      body: { ...body },
      json: true,
    };

    const response = new Promise((resolve, reject) => {
      request(options, function (error, response, body) {
        if (error) {
          console.log("ERROR >>>> ", error);
          throw new Error("VERIFF_SESSION_FAILED");
        }
        resolve(body);
      });
    });

    const r = await response;

    //on success response, first update or create a session id record in verification collection.
    if (r.status === "success") {
      const { id, url } = r.verification;

      const db = await VerificationModel.findOne({
        user: req.user,
      });

      // check in db if user id exists
      if (db) {
        // it means, id exists so just update the session id
        let filter = {
          user: req.user,
        };

        let update = {
          sessionId: id,
        };

        await VerificationModel.findOneAndUpdate(filter, update);
      } else {
        // it means, save a new document
        const newDoc = new VerificationModel({
          sessionId: id,
          sessionUrl: url,
          user: req.user,
        });

        await newDoc.save();
      }

      // return response from veriff
      res.status(201).json({
        data: r,
      });
    }
    return new Error("VERIFF_SESSION_FAILED");
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const sendMedia = async (req, res) => {
  try {
    const { base64Image } = req.body;
    console.log("base64Image >>>> ", req.user);
    const db = await VerificationModel.findOne({
      user: req.user,
    });

    if (db) {
      const { sessionId } = db;

      let body = {
        image: {
          context: "document-front",
          content: base64Image,
        },
      };

      const bodyAsString = JSON.stringify(body);

      const HMAC_SIGNATURE = getHMACSignature(private_key, bodyAsString);

      var options = {
        method: "POST",
        url: `${VERIFF_BASE_URL}/v1/sessions/${sessionId}/media`,
        headers: {
          "Content-Type": "application/json",
          "X-AUTH-CLIENT": auth_key,
          "X-HMAC-SIGNATURE": HMAC_SIGNATURE,
        },
        body: { ...body },
        json: true,
      };

      const response = new Promise((resolve, reject) => {
        request(options, function (error, response, body) {
          if (error) {
            throw new Error(error);
          }
          resolve(body);
        });
      });

      const r = await response;

      if (r.status === "success") {
        res.status(200).json({
          data: r,
        });
      } else {
        res.status(400).json({
          data: r,
        });
      }
    } else {
      res.status(400).json({
        message: "User session does not exist",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getSessionInfo = async (req, res) => {
  try {
    const db = await VerificationModel.findOne({
      user: req.user,
    });

    if (db) {
      const { sessionId } = db;

      const JSONResponse = await getSessionDetail(sessionId);

      if (JSONResponse.status === "success") {
        if (JSONResponse.verification === null) {
          return res.status(200).json({
            message: "We will let you know once the process is completed",
          });
        }

        let _code = JSONResponse.verification?.code;

        if (_code === 9001) {
          // person has been verified

          let filter = {
            _id: req.user,
          };
          const update = {
            documentsStatus: "VERIFIED",
          };

          await User.findOneAndUpdate(filter, update);

          return res.status(200).json({
            message: "Verification completed",
            code: _code,
          });
        }

        if (_code === 9102) {
          return res.status(400).json({
            message: "Verification failed.",
            code: _code,
          });
        }

        if (_code === 9103) {
          return res.status(400).json({
            message: "Resubmission required",
            code: _code,
          });
        }

        if (_code === 9104) {
          return res.status(400).json({
            message: "Verification expired",
            code: _code,
          });
        }
      }
    } else {
      res.status(404).json({
        message: "User session does not exist",
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

export { createVeriffSession, getSessionInfo, sendMedia };
