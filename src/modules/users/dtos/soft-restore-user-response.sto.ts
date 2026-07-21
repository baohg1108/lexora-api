import { UserResponseDto } from './user-response.dto';

export class SoftRestoreUserResponseDto extends UserResponseDto {
  deletedAt!: Date | null;
}
