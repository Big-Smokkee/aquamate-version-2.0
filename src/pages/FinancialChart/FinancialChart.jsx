// React + Recharts minimal example
import React from "react";
import {
    LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import data from "./aquamate36.json"; // your JSON file

export default function FinancialChart() {
    // convert string values like "180K" to numbers (thousand BDT)
    const parse = d => {
        const toNum = s => Number(String(s).replace(/[^0-9.-]+/g, ""));
        return d.map(r => ({
            month: r.month,
            deviceRevenue: toNum(r.device_revenue || r.deviceRevenue),
            subscriptionRevenue: toNum(r.subscription_revenue || r.subscriptionRevenue),
            netAfterCogs: toNum(r.net_profit_after_cogs || r.netProfitAfterCogs)
        }));
    };

    const chartData = parse(data);

    return (
        <ResponsiveContainer width="100%" height={360}>
            <LineChart data={chartData} margin={{ top: 20, right: 40, left: 0, bottom: 5 }}>
                <XAxis dataKey="month" label={{ value: "Month", position: "insideBottom", offset: -5 }} />
                <YAxis label={{ value: "Amount (K BDT)", angle: -90, position: "insideLeft" }} />
                <Tooltip formatter={(value) => `${value}K`} />
                <Legend verticalAlign="bottom" />
                <Line type="monotone" dataKey="deviceRevenue" stroke="#1f77b4" name="Device Revenue" />
                <Line type="monotone" dataKey="subscriptionRevenue" stroke="#2ca02c" name="Subscription Revenue" />
                <Line type="monotone" dataKey="netAfterCogs" stroke="#ff7f0e" name="Net After COGS" />
            </LineChart>
        </ResponsiveContainer>
    );
}
