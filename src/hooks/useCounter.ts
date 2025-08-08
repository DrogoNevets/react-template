import { useState, useCallback, useMemo } from 'react';

export type UseCounterOptions = {
  initialValue?: number;
  min?: number;
  max?: number;
};

export type UseCounterReturn = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  canIncrement: boolean;
  canDecrement: boolean;
};

export const useCounter = ({
  initialValue = 0,
  min = 0,
  max = 10,
}: UseCounterOptions): UseCounterReturn => {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount(prevCount => {
      if (max !== undefined && prevCount >= max) {
        return prevCount;
      }
      return prevCount + 1;
    });
  }, [max]);

  const decrement = useCallback(() => {
    setCount(prevCount => {
      if (min !== undefined && prevCount <= min) {
        return prevCount;
      }
      return prevCount - 1;
    });
  }, [min]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  const canIncrement = useMemo(() => {
    return max === undefined || count < max;
  }, [count, max]);

  const canDecrement = useMemo(() => {
    return min === undefined || count > min;
  }, [count, min]);

  return {
    count,
    increment,
    decrement,
    reset,
    canIncrement,
    canDecrement,
  };
};
