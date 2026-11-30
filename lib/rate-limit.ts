import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv()

export const signInLimiter = new Ratelimit({
    redis,
    prefix: 'rl:signin',
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    timeout: 2000,
});