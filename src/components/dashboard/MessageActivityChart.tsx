
import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import {
  getMessageActivity,
  type MessageActivity,
} from "../../services/auditService";

function MessageActivityChart() {
  const [data, setData] = useState<MessageActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        setLoading(true);

        const result = await getMessageActivity(7);

        setData(result);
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

    fetchActivity();
  }, []);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E2E8F0",
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Message Activity
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Completed and failed messages over the last 7 days.
        </Typography>

        {loading && (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        {!loading && !error && (
          <Box sx={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="day" />
                <YAxis />

                <Tooltip />
                <Legend />

                <Area
                  type="monotone"
                  dataKey="completed"
                  name="Completed"
                  stroke="#16A34A"
                  fill="#16A34A"
                  fillOpacity={0.12}
                />

                <Area
                  type="monotone"
                  dataKey="failed"
                  name="Failed"
                  stroke="#DC2626"
                  fill="#DC2626"
                  fillOpacity={0.12}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default MessageActivityChart;
