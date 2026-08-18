import {decode} from 'base64-arraybuffer';
import S3 from 'aws-sdk/clients/s3';
import RNFS from 'react-native-fs';



const uploadImageOnS3 = async (file: any) => {
  const s3bucket = new S3({
    accessKeyId: 'AKIASRSBJX3VSBQXJ24P',
    secretAccessKey: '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',
    signatureVersion: 'v4',
  });

  let contentType = file.mime;
  let contentDeposition = 'inline;filename="' + file.path + '"';

  const base64 = await RNFS.readFile(file.path, 'base64');
  const arrayBuffer = decode(base64);

  const params = {
    Bucket: 'techout-bucket',
    Key: generateFileNameWithTimestamp(file),
    Body: arrayBuffer,
    ContentType: contentType,
    ContentDisposition: contentDeposition,
  };

  return new Promise((resolve, reject) => {
    s3bucket.upload(params, (err: any, data: any) => {
      if (err) {
        reject(err);
      } else {
        resolve(data.Location);
      }
    });
  });
};





const uploadVideoOnS3 = async (file : any) => {

  try{

  const s3bucket = new S3({
    accessKeyId: 'AKIASRSBJX3VSBQXJ24P',
    secretAccessKey: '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',
    signatureVersion: 'v4',
  });

  let contentType = file.mime;
  let contentDisposition = 'inline;filename="' + file.path + '"';


  const base64 = await RNFS.readFile(file.path, 'base64');
  const arrayBuffer = decode(base64);


  const params = {
    Bucket: 'techout-bucket',
    Key: generateFileNameWithTimestamp(file), // Assuming you have a function to generate a unique file name
    Body: arrayBuffer,
    ContentType: contentType,
    ContentDisposition: contentDisposition,
  };

  return new Promise((resolve, reject) => {
    s3bucket.upload(params, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data.Location);
      }
    });
  });
}
catch(err){
  console.log('error in uploading : ' , err)
}
};



function generateFileNameWithTimestamp(fileObject: any) {
  // Get the path from the file object
  const filePath = fileObject.path;

  // Extract the filename from the path
  const fileName = filePath.substring(filePath.lastIndexOf('/') + 1);

  // Generate a timestamp (e.g., current timestamp)
  const timestamp = Date.now();

  // Append the timestamp to the filename
  const fileNameWithTimestamp = `${fileName}_${timestamp}`;

  return fileNameWithTimestamp;
}

export  {uploadImageOnS3 , uploadVideoOnS3};
