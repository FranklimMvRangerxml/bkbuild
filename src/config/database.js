import sqlite3 from 'sqlite3';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ruta de la base de datos
const dbPath = join(__dirname, '..', 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar a SQLite:', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite');
        createTables();
    }
});

// Crear tablas de forma segura
function createTables() {

    db.run(`
        CREATE TABLE IF NOT EXISTS sedes (
            id_sede INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            celular TEXT,
            ubicacion TEXT,
            opcio1 TEXT,
            opcio2 TEXT,
            opcio3 TEXT,
            horarioAtencion TEXT,
            tieneCupo INTEGER,
            status TEXT DEFAULT 'Active'
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS empresas (
            id_empresa INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            foto_url TEXT,
            correo TEXT UNIQUE,
            direccion TEXT,
            telefono TEXT,
            password TEXT,
            salario_basico_standard REAL,
            valor_hora_standard REAL,
            valor_hora_extra_standard REAL,
            sedes INTEGER,
            fecha_registro DATETIME,
            status TEXT NOT NULL DEFAULT 'Active',
            FOREIGN KEY (sedes) REFERENCES sedes (id_sede)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS trabajadores (
            id_trabajadores INTEGER PRIMARY KEY AUTOINCREMENT,
            foto_url TEXT,
            cedula TEXT UNIQUE,
            nombre TEXT NOT NULL,
            correo TEXT UNIQUE NOT NULL,
            telefono TEXT,
            password TEXT NOT NULL,
            sede INTEGER NOT NULL,
            fecha_inicio_contrato DATE,
            fecha_fin_contrato DATE,
            salario_basico REAL,
            valor_turno REAL,
            valor_hora_extra REAL,
            fecha_registro DATETIME,
            rol TEXT NOT NULL DEFAULT 'trabajador',
            status TEXT NOT NULL DEFAULT 'Active',
            FOREIGN KEY (sede) REFERENCES sedes (id_sede)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS ingreso (
            id_ingreso INTEGER PRIMARY KEY AUTOINCREMENT,
            horaEntrada TEXT,
            horaSalida TEXT,
            ubicacion_urlEntrada TEXT,
            ubicacion_urlSalida TEXT,
            fecha DATE NOT NULL,
            timestamp DATETIME NOT NULL,
            idtrabajador INTEGER NOT NULL,
            status TEXT DEFAULT 'Active',
            FOREIGN KEY (idtrabajador) REFERENCES trabajadores (id_trabajadores)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS horarios (
            id_horario INTEGER PRIMARY KEY AUTOINCREMENT,
            id_usuario INTEGER NOT NULL,
            dia_semana INTEGER NOT NULL,
            hora_entrada TIME,
            hora_salida TIME,
            tolerancia_minutos INTEGER,
            fecha_registro DATETIME,
            FOREIGN KEY (id_usuario) REFERENCES trabajadores (id_trabajadores)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS pagos (
            id_pago INTEGER PRIMARY KEY AUTOINCREMENT,
            id_empresa INTEGER NOT NULL,
            fecha_pago DATE NOT NULL,
            imagen_comprobante TEXT,
            descripcion TEXT,
            meses_cubiertos TEXT,
            valor_total REAL,
            status TEXT,
            fecha_registro DATETIME,
            FOREIGN KEY (id_empresa) REFERENCES empresas (id_empresa)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS ReservasCliente (
            idreservas INTEGER PRIMARY KEY AUTOINCREMENT,
            sedeid INTEGER NOT NULL,
            tuNombre TEXT,
            correo TEXT,
            celular TEXT
            CantPersonas INTEGER,
            fecha DATETIME,
            hora TEXT,
            formadePago TEXT,
            ubucaciónCliente TEXT,
            pedido TEXT,
            status TEXT DEFAULT 'Ninguno',
            FOREIGN KEY (sedeid) REFERENCES sedes (id_sede)
        )
    `);

    // Si quieres usar trabajadores como usuarios:
    db.run(`
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES trabajadores (id_trabajadores)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS files (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            originalname TEXT NOT NULL,
            size INTEGER NOT NULL,
            mimetype TEXT NOT NULL,
            path TEXT NOT NULL,
            uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

export default db;
