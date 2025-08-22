export type Especialidad = "Medico de familia" | "Pediatra" | "Cardiólogo";

export interface Pacientes {
  id: number;
  nombre: string;
  apellidos: string;
  sexo: string;
  temperatura: number;
  frecuenciaCardiaca: number;
  especialidad: Especialidad;
  edad: number;
}

// Datos iniciales de pacientes
export const pacientes: Pacientes[] = [
  { id: 1, nombre: "John", apellidos: "Doe", sexo: "Male", temperatura: 36.8, frecuenciaCardiaca: 80, especialidad: "Medico de familia", edad: 44 },
  { id: 2, nombre: "Jane", apellidos: "Doe", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 70, especialidad: "Medico de familia", edad: 43 },
  { id: 3, nombre: "Junior", apellidos: "Doe", sexo: "Male", temperatura: 36.8, frecuenciaCardiaca: 90, especialidad: "Pediatra", edad: 8 },
  { id: 4, nombre: "Mary", apellidos: "Wien", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 120, especialidad: "Medico de familia", edad: 20 },
  { id: 5, nombre: "Scarlett", apellidos: "Somez", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 110, especialidad: "Cardiólogo", edad: 30 },
  { id: 6, nombre: "Brian", apellidos: "Kid", sexo: "Male", temperatura: 39.8, frecuenciaCardiaca: 80, especialidad: "Pediatra", edad: 11 }
];

// Apartado 1a
export const obtenPacientesAsignadosAPediatria = (pacientes: Pacientes[]): Pacientes[] => {
  const resultado: Pacientes[] = [];
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].especialidad === "Pediatra") {
      resultado.push(pacientes[i]);
    }
  }
  return resultado;
};

// Apartado 1b
export const obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios = (pacientes: Pacientes[]): Pacientes[] => {
  const resultado: Pacientes[] = [];
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].especialidad === "Pediatra" && pacientes[i].edad < 10) {
      resultado.push(pacientes[i]);
    }
  }
  return resultado;
};

// Apartado 2
export const activarProtocoloUrgencia = (pacientes: Pacientes[]): boolean => {
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].frecuenciaCardiaca > 100 && pacientes[i].temperatura > 39) {
      return true;
    }
  }
  return false;
};

// Apartado 3
export const reasignaPacientesAMedicoFamilia = (pacientes: Pacientes[]): Pacientes[] => {
  const resultado: Pacientes[] = [];
  for (let i = 0; i < pacientes.length; i++) {
    const paciente = { ...pacientes[i] };
    if (paciente.especialidad === "Pediatra") {
      paciente.especialidad = "Medico de familia";
    }
    resultado.push(paciente);
  }
  return resultado;
};

// Apartado 4
export const HayPacientesDePediatria = (pacientes: Pacientes[]): boolean => {
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].especialidad === "Pediatra") {
      return true;
    }
  }
  return false;
};

// Apartado 5 (opcional)
export interface NumeroPacientesPorEspecialidad {
  medicoDeFamilia: number;
  pediatria: number;
  cardiologia: number;
}

export const cuentaPacientesPorEspecialidad = (pacientes: Pacientes[]): NumeroPacientesPorEspecialidad => {
  const conteo: NumeroPacientesPorEspecialidad = { medicoDeFamilia: 0, pediatria: 0, cardiologia: 0 };
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].especialidad === "Medico de familia") conteo.medicoDeFamilia++;
    if (pacientes[i].especialidad === "Pediatra") conteo.pediatria++;
    if (pacientes[i].especialidad === "Cardiólogo") conteo.cardiologia++;
  }
  return conteo;
};
