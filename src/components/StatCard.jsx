import { Box, Typography } from "@mui/material";

export default function StatCard({ title, value }) {
    return (
        <Box
            sx={{
                p: 2,
                borderRadius: 3,
                background: "#fff",
                boxShadow: 2,
            }}
        >
            <Typography variant="body2">{title}</Typography>
            <Typography variant="h5" fontWeight="bold">
                {value}
            </Typography>
        </Box>
    );
}