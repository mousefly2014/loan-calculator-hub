type Result = {
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
};

export default function ResultPanel({ result }: { result: Result }) {
  return (
    <div className="space-y-6">

      {/* 主指标 */}
      <div className="text-center bg-gray-50 p-6 rounded-xl">
        <p className="text-sm text-gray-500">Monthly Payment</p>
        <p className="text-4xl font-bold text-green-600">
          ${result.monthlyPayment.toFixed(2)}
        </p>
      </div>

      {/* 明细 */}
      <div className="grid md:grid-cols-2 gap-4 text-center">

        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Total Interest</p>
          <p className="text-lg font-semibold text-red-500">
            ${result.totalInterest.toFixed(2)}
          </p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Total Cost</p>
          <p className="text-lg font-semibold">
            ${result.totalCost.toFixed(2)}
          </p>
        </div>

      </div>

    </div>
  );
}