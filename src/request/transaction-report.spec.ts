import { describe, expect, it } from 'vitest';
import { Tag } from '../constants.js';
import { ArgumentError } from '../errors.js';
import TransactionReport from './transaction-report.js';

describe('TransactionReport()', () => {
  it('throws an error if TransactionReport.ipAddress is not valid', () => {
    const report = () =>
      new TransactionReport({
        ipAddress: 'foo',
        tag: Tag.CHARGEBACK,
      });
    expect(report).toThrow(ArgumentError);
    expect(report).toThrow('transactionReport.ipAddress');
  });

  it('does not send an empty TransactionReport.ipAddress', () => {
    const report = new TransactionReport({
      ipAddress: '',
      tag: Tag.CHARGEBACK,
      transactionId: 'abc123',
    });
    expect(report.toString()).not.toContain('ip_address');
  });

  it('throws an error if TransactionReport.tag is not valid', () => {
    const report = () =>
      new TransactionReport({
        transactionId: 'abc123',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        tag: 'foobar',
      });
    expect(report).toThrow(ArgumentError);
    expect(report).toThrow('transactionReport.tag');
  });

  it('constructs with ipAddress', () => {
    expect(() => {
      new TransactionReport({
        ipAddress: '1.1.1.1',
        tag: Tag.CHARGEBACK,
      });
    }).not.toThrow();
  });

  it('constructs with maxmindId', () => {
    expect(() => {
      new TransactionReport({
        maxmindId: '12345678',
        tag: Tag.CHARGEBACK,
      });
    }).not.toThrow();
  });

  it('constructs with minfraudId', () => {
    expect(() => {
      new TransactionReport({
        minfraudId: '58fa38d8-4b87-458b-a22b-f00eda1aa20',
        tag: Tag.CHARGEBACK,
      });
    }).not.toThrow();
  });

  it('constructs with transactionId', () => {
    expect(() => {
      new TransactionReport({
        transactionId: 'abc123',
        tag: Tag.CHARGEBACK,
      });
    }).not.toThrow();
  });

  it('throws an error if no identifier field is set', () => {
    const report = () =>
      new TransactionReport({
        tag: Tag.CHARGEBACK,
      });
    expect(report).toThrow(ArgumentError);
    expect(report).toThrow(
      'The report must contain at least one of the following fields: `maxmindId`, `minfraudId`, `transactionId`.'
    );
  });

  it('accepts the clear tag', () => {
    expect(() => {
      new TransactionReport({
        transactionId: 'abc123',
        tag: Tag.CLEAR,
      });
    }).not.toThrow();
  });
});
