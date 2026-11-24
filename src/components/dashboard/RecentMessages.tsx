import { useEffect, useState } from "react";

import {
  Alert,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Box,
} from "@mui/material";

import {
  getRecentMessages,
  type AuditMessage,
} from "../../services/auditService";

function RecentMessages() {
  const [messages, setMessages] = useState<AuditMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);

        const data = await getRecentMessages(5);

        setMessages(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const getStatusColor = (
    status: AuditMessage["status"],
  ): "success" | "warning" | "error" => {
    switch (status) {
      case "Completed":
        return "success";
      case "Pending":
        return "warning";
      case "Failed":
        return "error";
    }
  };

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
          Recent Messages
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Latest messages processed by the integration middleware.
        </Typography>

        {loading && (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        )}

        {error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && (
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Message ID</TableCell>
                  <TableCell>Message Type</TableCell>
                  <TableCell>Source</TableCell>
                  <TableCell>Destination</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Received At</TableCell>
                  <TableCell>Error Message</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {messages.map((message) => (
                  <TableRow key={message.id} hover>
                    <TableCell>{message.messageId}</TableCell>

                    <TableCell>{message.messageType}</TableCell>

                    <TableCell>{message.sourceSystem}</TableCell>

                    <TableCell>{message.destinationSystem}</TableCell>

                    <TableCell>
                      <Chip
                        label={message.status}
                        color={getStatusColor(message.status)}
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      {new Date(message.receivedAt).toLocaleString()}
                    </TableCell>

                    <TableCell sx={{ minWidth: 250, maxWidth: 400 }}>
                      {message.errorMessage?.trim() ? (
                        <Typography
                          variant="body2"
                          color="error"
                          sx={{
                            whiteSpace: "normal",
                            overflowWrap: "anywhere",
                          }}
                        >
                          {message.errorMessage}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          —
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ))}

                {messages.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      No messages found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}

export default RecentMessages;
