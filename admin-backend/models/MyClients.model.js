import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const my_clients_schema = mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
    belongsTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Apply the pagination plugin to your schema
my_clients_schema.plugin(mongoosePaginate);

export default mongoose.model("MyClients", my_clients_schema);
