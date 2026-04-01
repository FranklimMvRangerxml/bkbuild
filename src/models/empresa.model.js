import db from "../config/database.js"

class Empresa {

    static Create(req, res) {
                const {
                    nombre,
                    foto_url,
                    correo,
                    direccion,
                    telefono,
                    password,
                    salario_basico_standard,
                    valor_hora_standard,
                    valor_hora_extra_standard,
                    sedes,
                    fecha_registro,
                    status
                } = req.body;
const ahora = new Date();
 if(foto_url !='empresa.jpg'){
 const nuevosDatos ={
                     nombre,
                    foto_url:`https://bombomsexxx.com/Rangerv1/uploads/${foto_url}`,
                    correo,
                    direccion,
                    telefono,
                    password,
                    salario_basico_standard,
                    valor_hora_standard,
                    valor_hora_extra_standard,
                    sedes:0,
                    fecha_registro:ahora.toLocaleString(),
                    status:"Active"
                } 
                const checkSql = "SELECT id_empresa FROM empresas WHERE correo = ?";
                db.get(checkSql, [correo], (err, row) => {
                    if (err) {
                        return res.status(500).json({ error: "Error verificando empresa: " + err.message });
                    }

                    if (row) {
                        return res.status(404).json({
                            message: "La empresa ya existe",
                        });
                        console.log(JSON.stringify(req.body),{
                            message: "La empresa ya existe",
                        })
                    }

                    // 2️⃣ INSERTAR SI NO EXISTE
                    const insertSql = `
                        INSERT INTO empresas (
                            nombre,
                            foto_url,
                            correo,
                            direccion,
                            telefono,
                            password,
                            salario_basico_standard,
                            valor_hora_standard,
                            valor_hora_extra_standard,
                            sedes,
                            fecha_registro,
                            status
                        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
                    `;

                    db.run(
                        insertSql,
                        [
                            nuevosDatos.nombre,
                            nuevosDatos.foto_url,
                            nuevosDatos.correo,
                            nuevosDatos.direccion,
                            nuevosDatos.telefono,
                            nuevosDatos.password,
                            nuevosDatos.salario_basico_standard,
                            nuevosDatos.valor_hora_standard,
                            nuevosDatos.valor_hora_extra_standard,
                            nuevosDatos.sedes,
                            nuevosDatos.fecha_registro,
                            nuevosDatos.status
                        ],
                        function (err) {
                            if (err) {
                                return res.status(500).json({ error: err.message });
                            }

                            return res.json({
                                message: "Empresa creada correctamente",
                                respuesta: "ok" 
                            });
                        }
                    );
                });
 }
  if (foto_url ==='empresa.jpg'){
    const nuevosDatos ={
                     nombre,
                    foto_url:`https://bombomsexxx.com/Rangerv1/Perfiles/${foto_url}`,
                    correo,
                    direccion,
                    telefono,
                    password,
                    salario_basico_standard,
                    valor_hora_standard,
                    valor_hora_extra_standard,
                    sedes:0,
                    fecha_registro:ahora.toLocaleString(),
                    status:"Active"
                } 
                const checkSql = "SELECT id_empresa FROM empresas WHERE correo = ?";
                db.get(checkSql, [correo], (err, row) => {
                    if (err) {
                        return res.status(500).json({ error: "Error verificando empresa: " + err.message });
                    }

                    if (row) {
                        return res.status(404).json({
                            message: "La empresa ya existe",
                        });
                        console.log(JSON.stringify(req.body),{
                            message: "La empresa ya existe",
                        })
                    }

                    // 2️⃣ INSERTAR SI NO EXISTE
                    const insertSql = `
                        INSERT INTO empresas (
                            nombre,
                            foto_url,
                            correo,
                            direccion,
                            telefono,
                            password,
                            salario_basico_standard,
                            valor_hora_standard,
                            valor_hora_extra_standard,
                            sedes,
                            fecha_registro,
                            status
                        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
                    `;

                    db.run(
                        insertSql,
                        [
                            nuevosDatos.nombre,
                            nuevosDatos.foto_url,
                            nuevosDatos.correo,
                            nuevosDatos.direccion,
                            nuevosDatos.telefono,
                            nuevosDatos.password,
                            nuevosDatos.salario_basico_standard,
                            nuevosDatos.valor_hora_standard,
                            nuevosDatos.valor_hora_extra_standard,
                            nuevosDatos.sedes,
                            nuevosDatos.fecha_registro,
                            nuevosDatos.status
                        ],
                        function (err) {
                            if (err) {
                                return res.status(500).json({ error: err.message });
                            }

                            return res.json({
                                message: "Empresa creada correctamente",
                                respuesta: "ok" 
                            });
                        }
                    );
                });
 }
               
            }

   static GetAll(req, res) {
        const sql = "SELECT * FROM empresas WHERE status = 'Active'  ORDER BY id_empresa DESC";

        db.all(sql, [], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
           
            return res.json(rows);
        });
    }

    // ====================================================
    // GET BY ID
    // ====================================================
    static GetById(req, res) {
        const { id } = req.params;

        const sql = "SELECT * FROM empresas WHERE id_empresa = ?";

        db.get(sql, [id], (err, row) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!row) return res.status(404).json({ message: "Empresa no encontrada" });

            return res.json(row);
        });
    }

    // ====================================================
    // UPDATE
    // ====================================================
    static Update(req, res) {
        const { id } = req.params;

        const {
            nombre,
            correo,
            direccion,
            telefono,
            password,
            salario_basico_standard,
            valor_hora_standard,
            valor_hora_extra_standard,
            sedes,
            status
        } = req.body;
const foto_url = req.file? `/uploads/${req.file.filename}`: null;
        const sql = `
            UPDATE empresas SET
                nombre = ?,
                foto_url = ?,
                correo = ?,
                direccion = ?,
                telefono = ?,
                password = ?,
                salario_basico_standard = ?,
                valor_hora_standard = ?,
                valor_hora_extra_standard = ?,
                sedes = ?,
                status = ?
            WHERE id_empresa = ?
        `;

        db.run(
            sql,
            [
                nombre,
                foto_url,
                correo,
                direccion,
                telefono,
                password,
                salario_basico_standard,
                valor_hora_standard,
                valor_hora_extra_standard,
                sedes,
                status,
                id
            ],
            function (err) {
                if (err) return res.status(500).json({ error: err.message });

                return res.json({
                    message: "Empresa actualizada correctamente",
                    changes: this.changes
                });
            }
        );
    }

    // ====================================================
    // DELETE / SOFT DELETE
    // ====================================================
    static Delete(req, res) {
        const { id } = req.params;

        const sql = `
            UPDATE empresas 
            SET status = 'Inactive'
            WHERE id_empresa = ?
        `;

        db.run(sql, [id], function (err) {
            if (err) return res.status(500).json({ error: err.message });

            return res.json({
                message: "Empresa desactivada correctamente",
                changes: this.changes
            });
        });
    }

}
export default Empresa;