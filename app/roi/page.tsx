"use client";

import { useState } from "react";

export default function ROICalculator() {
  const [employees, setEmployees] = useState(10);
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [hourlyCost, setHourlyCost] = useState(35);
  const [automationRate, setAutomationRate] = useState(60);

  const weeklySavings = employees * hoursPerWeek * (automationRate / 100) * hourlyCost;
  const monthlySavings = weeklySavings * 4;
  const annualSavings = weeklySavings * 52;
  const implementationCost = 25000;
  const roi = ((annualSavings - implementationCost) / implementationCost) * 100;
  const paybackWeeks = Math.ceil(implementationCost / weeklySavings);

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-blue-500 font-medium text-sm mb-4 tracking-wide uppercase text-center">
        ROI Calculator
      </p>
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        See Your Potential Savings
      </h1>
      <p className="text-neutral-400 text-center mb-16 max-w-xl mx-auto">
        Adjust the numbers below to estimate how much AI automation could save
        your business.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-medium mb-2">
              Number of employees doing the task
            </label>
            <input
              type="range"
              min={1}
              max={100}
              value={employees}
              onChange={(e) => setEmployees(+e.target.value)}
              className="w-full accent-blue-600"
            />
            <div className="text-2xl font-bold mt-1">{employees}</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Hours per week spent on the task (per person)
            </label>
            <input
              type="range"
              min={1}
              max={60}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(+e.target.value)}
              className="w-full accent-blue-600"
            />
            <div className="text-2xl font-bold mt-1">{hoursPerWeek} hrs</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Average hourly cost (salary + benefits)
            </label>
            <input
              type="range"
              min={15}
              max={150}
              value={hourlyCost}
              onChange={(e) => setHourlyCost(+e.target.value)}
              className="w-full accent-blue-600"
            />
            <div className="text-2xl font-bold mt-1">${hourlyCost}/hr</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              What % of this task can AI automate?
            </label>
            <input
              type="range"
              min={10}
              max={95}
              value={automationRate}
              onChange={(e) => setAutomationRate(+e.target.value)}
              className="w-full accent-blue-600"
            />
            <div className="text-2xl font-bold mt-1">{automationRate}%</div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
            <h3 className="text-sm font-medium text-neutral-400 mb-6 uppercase tracking-wide">
              Your Estimated Savings
            </h3>

            <div className="space-y-6">
              <div>
                <div className="text-neutral-500 text-sm">Per Week</div>
                <div className="text-3xl font-bold text-green-500">
                  ${weeklySavings.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-neutral-500 text-sm">Per Month</div>
                <div className="text-3xl font-bold text-green-500">
                  ${monthlySavings.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-neutral-500 text-sm">Per Year</div>
                <div className="text-4xl font-bold text-green-500">
                  ${annualSavings.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-800 mt-6 pt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Implementation cost</span>
                <span className="font-medium">
                  ${implementationCost.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">ROI</span>
                <span className="font-bold text-blue-500">
                  {roi > 0 ? Math.round(roi) : 0}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Payback period</span>
                <span className="font-medium">
                  {paybackWeeks < 100 ? `${paybackWeeks} weeks` : "12+ months"}
                </span>
              </div>
            </div>
          </div>

          <a
            href="/contact"
            className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-colors"
          >
            Get a Free Assessment →
          </a>
          <p className="text-neutral-600 text-xs text-center">
            These are estimates based on industry averages. Your actual savings
            will vary. A free assessment gives you exact numbers.
          </p>
        </div>
      </div>
    </section>
  );
}
