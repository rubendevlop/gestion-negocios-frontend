export const calculateCartTotals = (items = []) => {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  return {
    subtotal,
    total: subtotal
  };
};
