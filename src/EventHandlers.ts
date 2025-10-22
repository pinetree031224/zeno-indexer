/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  ZenoHub,
  ZenoHub_FaucetClaimed,
  ZenoHub_TokenStaked,
  ZenoHub_TokenUnstaked,
} from "generated";

ZenoHub.FaucetClaimed.handler(async ({ event, context }) => {
  const entity: ZenoHub_FaucetClaimed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.ZenoHub_FaucetClaimed.set(entity);
});

ZenoHub.TokenStaked.handler(async ({ event, context }) => {
  const entity: ZenoHub_TokenStaked = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.ZenoHub_TokenStaked.set(entity);
});

ZenoHub.TokenUnstaked.handler(async ({ event, context }) => {
  const entity: ZenoHub_TokenUnstaked = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.ZenoHub_TokenUnstaked.set(entity);
});
