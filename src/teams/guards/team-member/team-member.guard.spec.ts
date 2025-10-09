import { TeamMemberGuard } from './team-member.guard';

describe('TeamMemberGuard', () => {
  it('should be defined', () => {
    expect(new TeamMemberGuard()).toBeDefined();
  });
});
