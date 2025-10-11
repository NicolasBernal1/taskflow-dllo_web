import { TeamLeaderGuard } from './team-leader.guard';

describe('TeamLeaderGuard', () => {
  it('should be defined', () => {
    expect(new TeamLeaderGuard()).toBeDefined();
  });
});
