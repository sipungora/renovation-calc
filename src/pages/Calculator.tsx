// src/pages/Calculator.tsx

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { calculateRenovationCost } from '@/services/calc';

function CalculatorContent() {
  // Ваш код калькулятора здесь
  return (
    <div>
      <h1>Renovation Calculator</h1>
      {/* ... форма калькулятора ... */}
    </div>
  );
}

// Оборачиваем в ProtectedRoute
export default function Calculator() {
  return (
    <ProtectedRoute>
      <CalculatorContent />
    </ProtectedRoute>
  );
}
