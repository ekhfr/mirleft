import { IsDateString, IsOptional, IsString } from 'class-validator';

export class AvailabilityQueryDto {
  @IsDateString()
  checkIn: string;

  @IsDateString()
  checkOut: string;

  @IsOptional()
  @IsString()
  roomId?: string; // Filtrer par chambre spécifique

  @IsOptional()
  @IsString()
  roomType?: string; // SUITE, CHAMBRE, DORTOIR
}