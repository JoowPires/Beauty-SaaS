// api/src/appointments/dto/create-appointment.dto.ts
export class CreateAppointmentDto {
  customerId: string;
  professionalId: string;
  serviceId: string;
  startTime: string; // Vai vir como string ISO (ex: "2023-11-25T14:00:00Z")
}