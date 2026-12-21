import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class SchedulerAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const header = request.headers['x-scheduler-header'];
    const provided = Array.isArray(header) ? header[0] : (header ?? '');
    const expected = process.env.SCHEDULER_SECRET ?? 'secret!';

    const a = Buffer.from(provided);
    const b = Buffer.from(expected);

    // constant-time comparison to avoid timing attacks
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new UnauthorizedException();
    }

    return true;
  }
}
