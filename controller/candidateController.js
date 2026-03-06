import candidate from "../models/candidateModels.js";

const createCandidate = async (req, res) => {
  try {

    const {firstName,lastName,email,dateOfBirth,residentialStreet1,residentialStreet2,permanentStreet1,permanentStreet2,fileName,fileType} = req.body;

    const files = req.files;

    if (!firstName || !lastName || !email || !dateOfBirth || !residentialStreet1 || !residentialStreet2) {
      return res.status(400).json({
        message: "All required fields must be filled"
      });
    }

    const dob = new Date(dateOfBirth);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();

    

    if (age < 18) {
      return res.status(400).json({
        message: "Candidate must be at least 18 years old"
      });
    }

    if (!permanentStreet1 || !permanentStreet2) {
      return res.status(400).json({
        message: "Permanent address is required"
      });
    }

    if (!files || files.length < 2) {
      return res.status(400).json({
        message: "Minimum 2 documents required"
      });
    }

    const documents = files.map((file, index) => ({
      fileName: fileName[index],
      fileType: fileType[index],
      filePath: file.path
    }));

    const newCandidate = await candidate.create({
      firstName,
      lastName,
      email,
      dateOfBirth,

      residentialAddress: {
        street1: residentialStreet1,
        street2: residentialStreet2
      },

      permanentAddress: {
        street1: permanentStreet1,
        street2: permanentStreet2
      },

      documents
    });

    return res.status(201).json({
      message: "Candidate created successfully",
      data: newCandidate
    });

  } catch (error) {
    console.log("error from create candidate", error);

    return res.status(500).json({
      message: "Server error"
    });
  }
};

export default createCandidate;