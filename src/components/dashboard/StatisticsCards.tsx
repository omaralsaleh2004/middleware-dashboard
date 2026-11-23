
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
} from "@mui/material";

import {
  getAuditSummary,
  type AuditSummary,
} from "../../services/auditService";

function StatisticsCards() {
  const [summary, setSummary] = useState<AuditSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await getAuditSummary();
        setSummary(data);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!summary) return null;

  const cards = [
    { title: "Total Messages", value: summary.total },
    { title: "Completed", value: summary.completed },
    { title: "Pending", value: summary.pending },
    { title: "Failed", value: summary.failed },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns="repeat(auto-fit, minmax(200px, 1fr))"
      gap={2}
    >
      {cards.map((card) => (
        <Card
          key={card.title}
          elevation={0}
          sx={{
            border: "1px solid #E2E8F0",
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              {card.title}
            </Typography>

            <Typography variant="h4" fontWeight={700} mt={1}>
              {card.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default StatisticsCards;
