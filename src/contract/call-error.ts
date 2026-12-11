import { Encoder as Calldata } from '@aeternity/aepp-calldata';
import { decode, Encoded } from '../utils/encoder.js';
import { ContractCallObject } from '../apis/node/index.js';

// decoding of a failed call doesn't depend on the contract ACI
const calldata = new Calldata([]);

/**
 * Decode the message of a failed contract call or contract creation.
 * @category contract
 * @param callObj - Call object, as returned by the node
 * @returns Message of the failure, `undefined` if the call succeeded
 */
export default function decodeCallError({
  returnType,
  returnValue,
}: Pick<ContractCallObject, 'returnType' | 'returnValue'>): string | undefined {
  switch (returnType) {
    case 'ok':
      return undefined;
    case 'revert':
      return calldata.decodeFateString(returnValue as Encoded.ContractBytearray);
    default:
      return decode(returnValue as Encoded.ContractBytearray).toString();
  }
}
