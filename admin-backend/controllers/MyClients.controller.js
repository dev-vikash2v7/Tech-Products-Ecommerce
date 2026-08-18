import MyClientsModel from "../models/MyClients.model.js";

// Create API controller functions
export const createClient = async (req, res) => {
  try {
    const { client, belongsTo } = req.body;

    // Check if the client already exists
    const existingClient = await MyClientsModel.findOne({ client, belongsTo });
    if (existingClient) {
      return res.status(400).json({ message: "Client already exists." });
    }

    // Create a new client
    const newClient = new MyClients({ client, belongsTo });
    await newClient.save();

    return res.status(201).json(newClient);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getClientsByBelongsTo = async (req, res) => {
  try {
    const belongsTo = req.user?._id;

    // Fetch clients based on belongsTo value
    const clients = await MyClientsModel.find({ belongsTo }).populate("client");

    return res.status(200).json(clients);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
