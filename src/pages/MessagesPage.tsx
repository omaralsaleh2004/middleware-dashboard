import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  TextField,
  MenuItem,
  Pagination,
  Chip,
} from "@mui/material";

import {
  getAllMessages,
  type AuditMessage,
  type AuditMessagesResponse,
} from "../services/auditService";

function MessagesPage() {
  const [messages, setMessages] = useState<AuditMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [direction, setDirection] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    async function loadMessages() {
      try {
        setLoading(true);
        setError("");

        const response: AuditMessagesResponse = await getAllMessages({
          page,
          pageSize: 10,
          status,
          direction,
          search,
        });

        setMessages(response.data);
        setTotalPages(response.totalPages);
        setTotalCount(response.totalCount);
      } catch {
        setError("Failed to load messages. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadMessages();
  }, [page, status, direction, search]);

  const getStatusColor = (
    value: string,
  ): "success" | "error" | "warning" | "default" => {
    switch (value) {
      case "Completed":
        return "success";
      case "Failed":
        return "error";
      case "Pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Messages
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        View, search, and monitor all integration messages.
      </Typography>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            label="Search Message ID"
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            sx={{ minWidth: 250 }}
          />

          <TextField
            select
            label="Status"
            size="small"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Failed">Failed</MenuItem>
          </TextField>

          <TextField
            select
            label="Direction"
            size="small"
            value={direction}
            onChange={(e) => {
              setDirection(e.target.value);
              setPage(1);
            }}
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="">All Directions</MenuItem>
            <MenuItem value="JSON → HL7">JSON → HL7</MenuItem>
            <MenuItem value="HL7 → JSON">HL7 → JSON</MenuItem>
          </TextField>
        </Box>
      </Paper>

      {/* Messages Table */}
      <Paper>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ m: 2 }}>
            {error}
          </Alert>
        ) : messages.length === 0 ? (
          <Alert severity="info" sx={{ m: 2 }}>
            No messages found.
          </Alert>
        ) : (
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Message ID</TableCell>
                  <TableCell>Message Type</TableCell>
                  <TableCell>Source</TableCell>
                  <TableCell>Destination</TableCell>
                  <TableCell>Direction</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Received At</TableCell>
                  <TableCell sx={{ minWidth: 300 }}>Error Message</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {messages.map((message) => (
                  <TableRow key={message.id} hover>
                    <TableCell>{message.messageId}</TableCell>

                    <TableCell>{message.messageType}</TableCell>

                    <TableCell>{message.sourceSystem}</TableCell>

                    <TableCell>{message.destinationSystem}</TableCell>

                    <TableCell>{message.direction}</TableCell>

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

                    {/* Error Message */}
                    <TableCell sx={{ minWidth: 300, maxWidth: 450 }}>
                      {message.errorMessage &&
                      message.errorMessage.trim() !== "" ? (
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
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Pagination */}
        {!loading && !error && totalCount > 0 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Total messages: {totalCount}
            </Typography>

            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, value) => setPage(value)}
              color="primary"
            />
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default MessagesPage;
