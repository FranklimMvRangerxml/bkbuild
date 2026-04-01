CREATE TABLE IF NOT EXISTS sedes (
  id_sede INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT,
  celular TEXT,
  ubicacion TEXT,
  horarioAtencion TEXT,
  tieneCupo INTEGER,
  status TEXT DEFAULT 'Active'
);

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
);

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
);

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
);

CREATE TABLE IF NOT EXISTS horarios (
  id_horario INTEGER PRIMARY KEY AUTOINCREMENT,
  id_usuario INTEGER NOT NULL,
  dia_semana INTEGER NOT NULL,
  hora_entrada TIME,
  hora_salida TIME,
  tolerancia_minutos INTEGER,
  fecha_registro DATETIME,
  FOREIGN KEY (id_usuario) REFERENCES trabajadores (id_trabajadores)
);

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
);

CREATE TABLE IF NOT EXISTS ReservasCliente (
  idreservas INTEGER PRIMARY KEY AUTOINCREMENT,
  sedeid INTEGER NOT NULL,
  CantPersonas INTEGER,
  fecha DATETIME,
  hora TEXT,
  formadePago TEXT,
  ubucaciónCliente TEXT,
  pedido TEXT,
  status TEXT DEFAULT 'Ninguno',
  FOREIGN KEY (sedeid) REFERENCES sedes (id_sede)
);