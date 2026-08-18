import axios from "axios";
import { baseURL } from "./ApiUtils";
import { Alert } from "react-native";

export const SendMail  = async ( data : {subject : string , message : string , from : string  , to : string}) =>{
    try{
        console.log(data)
        
       await axios.post(`${baseURL}/send-mail` , {
            subject : data.subject ,
             message  : data.message ,
              from  : data.from,
               to : data.to
        }).then((res)=> {
            console.log('send mail')
        })
        .catch(err=> {
            console.log(err)
            throw new Error()})
    }
    catch(err){
        console.log(err)
        throw new Error()
    }
}