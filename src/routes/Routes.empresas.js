 import express from "express"
import Empresa from "../models/empresa.model.js"
import upload from "../servicioshttp/upload.js"
import { decryptData } from "../models/cryptoBack.js";
 export const Routermpresas =  express.Router();


 Routermpresas.route("/Empresa")
 .get(Empresa.GetAll)
 .post(decryptData,Empresa.Create)
 //como la imagen se envia desde el front solo es guardar los datos
 
 Routermpresas.route("/Empresa/:id")
 .get(Empresa.GetById)
 .put(upload.single('foto_url'),Empresa.Update)
 .delete(Empresa.Delete)
 