export interface Servicio {
  id: number;
  titulo: string;
  estado: string;
  tecnologias: string[];
}

export interface RespuestaTecTec {
  agencia: string;
  descripcion: string;
  servicios: Servicio[];
}
