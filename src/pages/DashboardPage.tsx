
import { Box, Typography } from "@mui/material";

import StatisticsCards from "../components/dashboard/StatisticsCards";
import MessageActivityChart from "../components/dashboard/MessageActivityChart";
import RecentMessages from "../components/dashboard/RecentMessages";

function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Integration Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Monitor and manage your healthcare integrations.
      </Typography>

      {/* Statistics */}
      <StatisticsCards />

      {/* Message Activity Chart */}
      <Box sx={{ mt: 4 }}>
        <MessageActivityChart />
      </Box>

      {/* Recent Messages */}
      <Box sx={{ mt: 4 }}>
        <RecentMessages />
      </Box>
    </Box>
  );
}

export default DashboardPage;
