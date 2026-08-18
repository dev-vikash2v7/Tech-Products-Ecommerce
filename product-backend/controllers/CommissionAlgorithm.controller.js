import CommissionAlgorithmModel from "../models/CommissionAlgorithm.model.js";


export const updateFormula = async (req , res) =>{

try{

  CommissionAlgorithmModel.findOneAndUpdate({}, req.body, { upsert: true, new: true })
  .then(doc => {
            if (doc) {
              console.log(doc)
            } else {
              console.log("No matching document found. A new document has been created.");
            }
          })
          .catch(err => {
          console.error("Error updating or creating values:", err);
        res.status(400).json({ message: 'error updating values' });

        });
        
      }
      catch(err){
        console.log(err)
        res.status(400).json({ message: 'error updating values' });
      }
      res.status(200).json({ message: 'Formula and parameters updated successfully' });
            

    

}

export const fetchFormula =async (req , res) =>{

    try {
    
        const formula = await CommissionAlgorithmModel.findOne();

        if (!formula) {
            return res.status(404).json({ error: 'Formula not found' });
        }

        const formulaResult =  `(itemPrice * (${formula.a} / ${formula.b})) +   (itemPrice / ((${formula.c} * ${formula.d}) / (${formula.e}))) ** ${formula.f}`;

            return res.status(404).json({ result: formulaResult });

    }
    catch (error) {
        console.error('Error getting formula and parameters:');
         res.status(500).json({ error: 'Internal Server Error' });
       }



}