import { Box, Paper } from "@mui/material";

export default function Services() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
                gap: 2,
            }}
        >
            {[1, 2, 3].map((i) => (
                <Paper key={i} sx={{ p: 2 }}>
                    Service {i}
                </Paper>
            ))}
        </Box>
    );
}