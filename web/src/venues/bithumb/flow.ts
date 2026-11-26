// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Bithumb: spot in won, on Upbit's API to the letter (see upbit).
 *
 * Here: every trade and the order book (`FLOW`), for the DOM, the tape and
 * footprints.
 */
import { relay, type Protocol } from '../kit';
import { tradeFlow } from '../kit-trades';
import { upbitSocket } from '../upbit/socket';

/** Every trade and the book: sockets for the DOM, the tape and footprints, by name. */
export const FLOW: Record<string, () => Protocol> = {
  'bithumb-spot': () => tradeFlow(upbitSocket(['wss://ws-api.bithumb.com/websocket/v1', ...relay('bithumb-spot')])),
};
