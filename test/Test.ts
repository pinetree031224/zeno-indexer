import assert from "assert";
import { 
  TestHelpers,
  ZenoHub_FaucetClaimed
} from "generated";
const { MockDb, ZenoHub } = TestHelpers;

describe("ZenoHub contract FaucetClaimed event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for ZenoHub contract FaucetClaimed event
  const event = ZenoHub.FaucetClaimed.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("ZenoHub_FaucetClaimed is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await ZenoHub.FaucetClaimed.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualZenoHubFaucetClaimed = mockDbUpdated.entities.ZenoHub_FaucetClaimed.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedZenoHubFaucetClaimed: ZenoHub_FaucetClaimed = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      user: event.params.user,
      token: event.params.token,
      amount: event.params.amount,
      timestamp: event.params.timestamp,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualZenoHubFaucetClaimed, expectedZenoHubFaucetClaimed, "Actual ZenoHubFaucetClaimed should be the same as the expectedZenoHubFaucetClaimed");
  });
});
