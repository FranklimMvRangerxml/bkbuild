
import CryptoJS from 'crypto-js';

export const decryptData = (req,res, next) => {
     const {datacrypto} = req.body
    const SECRET_KEY ="Elqueabitaabjolasombradelopnipotentenotemeradellazodelcazador"
  try {
    // Desencriptar
    const bytes = CryptoJS.AES.decrypt(datacrypto, SECRET_KEY);
    
    // Convertir a string
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    
    if (!decryptedString) {
      throw new Error('Clave incorrecta o datos corruptos');
    }
    //Datos que se pasaran al nuevo request
   req.body = JSON.parse(decryptedString)
   next();
  } catch (error) {
    console.error('Error desencriptando:', error);
    throw new Error('No se pudo desencriptar los datos');
  }
};

export const decompressData = (compressedData) => {
  try {
    // Decodificar base64
    const decoded = decodeURIComponent(escape(atob(compressedData)));
    
    // Parsear JSON
    return JSON.parse(decoded);
  } catch (error) {
    console.error('Error descomprimiendo:', error);
    throw new Error('No se pudo descomprimir los datos');
  }
};

