import { Box } from "@mui/material";
import StatCard from "../components/StatCard";

export default function Home() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    md: "1fr 1fr 1fr 1fr",
                },
                gap: 2,
            }}
        >
            <StatCard title="Members" value="765K" />
            <StatCard title="Branches" value="15" />
            <StatCard title="Buy Rate" value="200K+" />
            <StatCard title="Brands" value="652" />
        </Box>
    );
}