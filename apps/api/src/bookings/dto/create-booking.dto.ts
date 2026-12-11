import {
  IsString, IsEmail, IsDateString, IsInt, IsOptional,
  IsArray, ValidateNested, Min, Max, IsEnum, IsNumber
} from 'class-validator';
import { Type } from 'class-transformer';

export class BookingItemDto {
  @IsString()
  roomId: string;

  @IsOptional()
  @IsString()
  bedId?: string; // Null pour chambre/suite entière

  @IsInt()
  @Min(1)
  quantity: number = 1; // Nombre de lits si dortoir
}

export class CreateBookingDto {
  @IsDateString()
  checkIn: string;

  @IsDateString()
  checkOut: string;

  @IsString()
  guestName: string;

  @IsEmail()
  guestEmail: string;

  @IsString()
  guestPhone: string;

  @IsOptional()
  @IsString()
  guestNationality?: string;

  @IsInt()
  @Min(1)
  adults: number = 1;

  @IsInt()
  @Min(0)
  children: number = 0;

  @IsOptional()
  @IsString()
  estimatedArrival?: string; // "14:30"

  @IsOptional()
  @IsString()
  specialRequests?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BookingItemDto)
  items: BookingItemDto[];

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  depositPercent?: number = 30;

  @IsOptional()
  @IsString()
  source?: string = 'website';
}