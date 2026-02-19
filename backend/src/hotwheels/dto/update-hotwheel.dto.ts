export class UpdateHotwheelDto {
  nombre?: string;
  serie?: string;
  anio?: number;
  color?: string;
  precio?: number;
  estado?: 'TENGO' | 'BUSCANDO' | 'VENDIDO';
  imagen?: string;
  notas?: string;
}
