// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * KuCoin: spot and USDT perpetuals (sized in contracts), reached through the
 * server's relay alone (see socket).
 *
 * Here: every trade and the order book (`FLOW`), for the DOM, the tape and
 * footprints.
 */
import type { Protocol } from '../kit';
import { tradeFlow } from '../kit-trades';
import { kucoinSocket } from './socket';

/** Every trade and the book: sockets for the DOM, the tape and footprints, by name. */
export const FLOW: Record<string, () => Protocol> = {
  'kucoin-spot': () => tradeFlow(kucoinSocket('kucoin-spot')),
  'kucoin-perp': () => tradeFlow(kucoinSocket('kucoin-perp')),
};
