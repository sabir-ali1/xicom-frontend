import mongoose from "mongoose"

const documentSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true
  },
  fileType: {
    type: String,
    enum: ["image", "pdf"],
    required: true
  },
  filePath: {
    type: String,
    required: true
  }
});

const candidateSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },

  lastName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  dateOfBirth: {
    type: Date,
    required: true
  },

  residentialAddress: {
    street1: {
      type: String,
      required: true
    },
    street2: {
      type: String,
      required: true
    }
  },

  permanentAddress: {
    street1: {
      type: String
    },
    street2: {
      type: String
    }
  },

  documents: {
    type: [documentSchema]
  }

}, { timestamps: true });

const candidate = mongoose.model("Candidate", candidateSchema);

export default candidate;