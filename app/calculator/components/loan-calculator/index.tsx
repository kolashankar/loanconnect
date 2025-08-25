'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calculator, DollarSign, Percent, Clock, TrendingUp } from 'lucide-react';

interface CalculationResults {
  monthlyPayment: number;
  totalInterest: number;
  totalAmount: number;
  paymentSchedule: Array<{
    month: number;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
}

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>('');
  const [interestRate, setInterestRate] = useState<string>('');
  const [loanTerm, setLoanTerm] = useState<string>('');
  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 100 / 12;
    const term = parseFloat(loanTerm) * 12;

    if (!principal || !rate || !term) return;

    const monthlyPayment = (principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    const totalAmount = monthlyPayment * term;
    const totalInterest = totalAmount - principal;

    // Generate payment schedule
    const paymentSchedule = [];
    let remainingBalance = principal;

    for (let month = 1; month <= term; month++) {
      const interestPayment = remainingBalance * rate;
      const principalPayment = monthlyPayment - interestPayment;
      remainingBalance -= principalPayment;

      paymentSchedule.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, remainingBalance),
      });
    }

    setResults({
      monthlyPayment,
      totalInterest,
      totalAmount,
      paymentSchedule: paymentSchedule.slice(0, 12), // Show first 12 months
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Calculator Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-6 w-6 text-blue-600" />
            <span>Loan Calculator</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700 mb-2">
              Loan Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="loanAmount"
                type="number"
                placeholder="50000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700 mb-2">
              Annual Interest Rate (%)
            </label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="interestRate"
                type="number"
                step="0.01"
                placeholder="5.5"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="loanTerm" className="block text-sm font-medium text-gray-700 mb-2">
              Loan Term (Years)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="loanTerm"
                type="number"
                placeholder="5"
                value={loanTerm}
                onChange={(e) => setLoanTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Button onClick={calculateLoan} className="w-full">
            Calculate Payment
          </Button>

          {/* Quick Preset Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <h4 className="col-span-2 font-medium text-gray-700 mb-2">Quick Presets:</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setLoanAmount('25000');
                setInterestRate('6.5');
                setLoanTerm('5');
              }}
            >
              Personal Loan
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setLoanAmount('300000');
                setInterestRate('3.5');
                setLoanTerm('30');
              }}
            >
              Mortgage
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setLoanAmount('30000');
                setInterestRate('4.5');
                setLoanTerm('6');
              }}
            >
              Auto Loan
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setLoanAmount('100000');
                setInterestRate('7.0');
                setLoanTerm('10');
              }}
            >
              Business Loan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatCurrency(results.monthlyPayment)}
                </div>
                <div className="text-sm text-gray-600">Monthly Payment</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(results.totalInterest)}
                </div>
                <div className="text-sm text-gray-600">Total Interest</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(results.totalAmount)}
                </div>
                <div className="text-sm text-gray-600">Total Amount</div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <span>Payment Schedule (First 12 Months)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Month</th>
                      <th className="text-right p-2">Payment</th>
                      <th className="text-right p-2">Principal</th>
                      <th className="text-right p-2">Interest</th>
                      <th className="text-right p-2">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.paymentSchedule.map((payment) => (
                      <tr key={payment.month} className="border-b">
                        <td className="p-2">{payment.month}</td>
                        <td className="text-right p-2">{formatCurrency(payment.payment)}</td>
                        <td className="text-right p-2">{formatCurrency(payment.principal)}</td>
                        <td className="text-right p-2">{formatCurrency(payment.interest)}</td>
                        <td className="text-right p-2">{formatCurrency(payment.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}