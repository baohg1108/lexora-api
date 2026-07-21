import { Exclude, Expose } from 'class-transformer';
import { UserLevel } from '../../../common/enums/user-level.enum';
import { UserRole } from '../../../common/enums/user-role.enum';

export class UserResponseDto {
  @Expose()
  email!: string;

  @Expose()
  firstName!: string;

  @Expose()
  lastName!: string;

  @Expose()
  phoneNumber!: string | null;

  @Expose()
  lastLogin!: Date | null;

  @Expose()
  address!: string | null;

  @Expose()
  avatarUrl!: string | null;

  @Expose()
  userLevel!: UserLevel;

  @Expose()
  userRole!: UserRole;

  @Expose()
  streakCount!: number;
}
