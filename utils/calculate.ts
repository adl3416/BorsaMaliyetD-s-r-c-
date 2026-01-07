/**
 * Stock Cost Reduction Calculator
 * Formula: Q₂ = (Q₁ × (Pₜ − P₁)) / (P₂ − Pₜ)
 * 
 * Where:
 * Q₁ = Current share quantity
 * P₁ = Current average price
 * P₂ = New purchase price
 * Pₜ = Target average price
 * Q₂ = Required share quantity to purchase
 */

export interface CalculatorInput {
  currentQuantity: number;
  currentPrice: number;
  newPrice: number;
  targetPrice: number;
}

export interface CalculatorResult {
  requiredQuantity: number;
  isValid: boolean;
  error?: string;
}

export const calculateRequiredQuantity = (
  input: CalculatorInput
): CalculatorResult => {
  const { currentQuantity, currentPrice, newPrice, targetPrice } = input;

  // Validate inputs
  if (
    currentQuantity <= 0 ||
    currentPrice <= 0 ||
    newPrice <= 0 ||
    targetPrice <= 0
  ) {
    return {
      requiredQuantity: 0,
      isValid: false,
      error: 'All values must be positive numbers',
    };
  }

  // Check for division by zero
  const denominator = newPrice - targetPrice;
  if (denominator === 0) {
    return {
      requiredQuantity: 0,
      isValid: false,
      error: 'New price cannot be equal to target price',
    };
  }

  // Formula: Q₂ = (Q₁ × (Pₜ − P₁)) / (P₂ − Pₜ)
  const numerator = currentQuantity * (targetPrice - currentPrice);
  const requiredQuantity = numerator / denominator;

  return {
    requiredQuantity,
    isValid: true,
  };
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};

export const getResultInterpretation = (
  requiredQuantity: number,
  languageCode: string
): string => {
  const interpretations: Record<string, (qty: number) => string> = {
    tr: (qty) =>
      qty >= 0
        ? `Hedef fiyata ulaşmak için ${Math.ceil(qty)} adet hisse almanız gerekir`
        : 'Bu hedef fiyata alım yaparak ulaşılamaz',
    en: (qty) =>
      qty >= 0
        ? `You need to buy ${Math.ceil(qty)} shares to reach the target price`
        : 'You cannot reach this target price by buying',
    de: (qty) =>
      qty >= 0
        ? `Sie müssen ${Math.ceil(qty)} Aktien kaufen, um den Zielpreis zu erreichen`
        : 'Sie können diesen Zielpreis nicht durch Kauf erreichen',
    pt: (qty) =>
      qty >= 0
        ? `Você precisa comprar ${Math.ceil(qty)} ações para atingir o preço alvo`
        : 'Você não pode atingir este preço alvo comprando',
    ar: (qty) =>
      qty >= 0
        ? `تحتاج إلى شراء ${Math.ceil(qty)} سهم للوصول إلى السعر المستهدف`
        : 'لا يمكنك الوصول إلى هذا السعر المستهدف عن طريق الشراء',
  };

  const interpreter = interpretations[languageCode] || interpretations.en;
  return interpreter(requiredQuantity);
};
