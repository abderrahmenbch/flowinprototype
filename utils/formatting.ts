import { CurrencyDisplay } from '../types';

export const formatCurrency = (amount: number, display: CurrencyDisplay): string => {
  if (display === 'compact') {
    if (amount >= 1000000) {
      return (amount / 1000000).toFixed(2).replace(/\.00$/, '') + 'M DA';
    }
    if (amount >= 1000) {
      return (amount / 1000).toFixed(1).replace(/\.0$/, '') + 'k DA';
    }
  }
  
  // Full formatting with space separator (common in Algeria/France)
  // e.g. 50 000 DA
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + ' DA';
};