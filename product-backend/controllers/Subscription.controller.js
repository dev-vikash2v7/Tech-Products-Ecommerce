import SubscriptionModel from "../models/Subscription.model.js";
import { error, success } from "../constants.js";

// Get user activity by date range
const insertSubscription = async (req, res) => {
  try {
    const  data = req.body;

   const newSubscription =  new SubscriptionModel(data)
  await newSubscription.save()

   return res.status(201).json(newSubscription);


  } catch (error) {

    res.status(500).json({ error: error.message});
  }
};


const getSubscription = async (req, res) => {
  try {

   const result = await SubscriptionModel.find()

   res.status(200).send(result);


  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const updateSubscription = async (req, res) => {
  try {
    const { id ,  newCommission } = req.body;

   const update = await SubscriptionModel.findByIdAndUpdate({_id : id}, { $set :{ commission: newCommission }},{new:true} )
   update.save()
      res.status(200).send('updated')

  } catch (error) {
    res.status(500).json({ error:error.message});
  }
};



export {
  getSubscription,
  insertSubscription,
  updateSubscription,
};
