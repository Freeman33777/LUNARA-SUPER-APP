import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getCodAmounts,
  roundMoney,
  type CodAmounts,
} from '../utils/codSettlement';

export type CodSettlementStatus = 'owed' | 'settled';

export interface CodOrderSettlement extends CodAmounts {
  orderNumber: string;
  status: CodSettlementStatus;
}

interface RecordCodDeliveryInput {
  orderNumber: string;
  total: number;
  riderFee: number;
}

interface SettlementContextValue {
  /** Rider wallet starts with a small GH₵0.30 credit. */
  riderBalance: number;
  owedAmount: number;
  isRiderBlocked: boolean;
  codOrders: CodOrderSettlement[];
  totalSettledReceived: number;
  sellerPaid: number;
  lunaraBalance: number;
  recordCodDelivery: (input: RecordCodDeliveryInput) => void;
  settleRiderWallet: () => void;
}

/** Rider wallet starts with a small credit; settling debt returns to it. */
export const RIDER_STARTING_CREDIT = 0.3;
export const RIDER_BLOCK_BALANCE = -50;

const SettlementContext = createContext<SettlementContextValue | null>(null);

/**
 * Tracks Cash on Delivery obligations:
 * rider wallet debt -> rider MoMo settlement -> seller payout via Lunara.
 */
export function SettlementProvider({ children }: { children: ReactNode }) {
  const [codOrders, setCodOrders] = useState<CodOrderSettlement[]>([]);

  const recordCodDelivery = useCallback((input: RecordCodDeliveryInput) => {
    setCodOrders((previous) => {
      if (previous.some((order) => order.orderNumber === input.orderNumber)) {
        return previous;
      }
      const amounts = getCodAmounts(input.total, input.riderFee);
      return [
        ...previous,
        {
          ...amounts,
          orderNumber: input.orderNumber,
          status: 'owed',
        },
      ];
    });
  }, []);

  const settleRiderWallet = useCallback(() => {
    setCodOrders((previous) => {
      if (!previous.some((order) => order.status === 'owed')) return previous;
      return previous.map((order) =>
        order.status === 'owed'
          ? { ...order, status: 'settled' as const }
          : order,
      );
    });
  }, []);

  const value = useMemo(() => {
    const owedOrders = codOrders.filter((order) => order.status === 'owed');
    const settledOrders = codOrders.filter(
      (order) => order.status === 'settled',
    );
    const owedAmount = roundMoney(
      owedOrders.reduce((total, order) => total + order.foodAmount, 0),
    );
    const totalSettledReceived = roundMoney(
      settledOrders.reduce((total, order) => total + order.foodAmount, 0),
    );
    const sellerPaid = roundMoney(
      settledOrders.reduce((total, order) => total + order.sellerPayout, 0),
    );
    const riderBalance = roundMoney(RIDER_STARTING_CREDIT - owedAmount);
    return {
      riderBalance,
      owedAmount,
      isRiderBlocked: riderBalance <= RIDER_BLOCK_BALANCE,
      codOrders,
      totalSettledReceived,
      sellerPaid,
      lunaraBalance: roundMoney(totalSettledReceived - sellerPaid),
      recordCodDelivery,
      settleRiderWallet,
    };
  }, [codOrders, recordCodDelivery, settleRiderWallet]);

  return (
    <SettlementContext.Provider value={value}>
      {children}
    </SettlementContext.Provider>
  );
}

export function useSettlement() {
  const context = useContext(SettlementContext);
  if (!context) {
    throw new Error('useSettlement must be used inside a SettlementProvider');
  }
  return context;
}
