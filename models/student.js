import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  nome: String,
  matricula: String,
  curso: String,
  status: String
});

export default mongoose.model("Student", StudentSchema);
