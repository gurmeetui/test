import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { name: "Jan", uv: 20 },
    { name: "Feb", uv: 30 },
    { name: "Mar", uv: 25 },
    { name: "Apr", uv: 40 },
    { name: "May", uv: 35 },
];

export default function ChartBox() {
    return (
        <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}