import { Box, Typography, Grid, Paper, Alert } from "@mui/material";
import { jwtDecode } from "jwt-decode";
import UserService from "@/service/user-service";

export default function SystemHealth() {
  // Determine whether the user has the EnMoDS Admin role
  const token = UserService.getToken();

  let isSupportUser = false;

  if (token) {
    const decoded = jwtDecode<{ client_roles?: string[] }>(
      token.toString()
    );

    isSupportUser =
      decoded.client_roles?.includes("Enmods Admin") ?? false;
  }

  // Placeholder data - will eventually come from PostgreSQL
  const healthData = {
    status: "Normal",
    queued: 8,
    processing: 1,
    oldestQueued: "10:42 AM",
    lastCompleted: "11:05 AM",
    failedLast24Hours: 2,
  };

  return (
    <Box sx={{ width: "90%", margin: "4em" }}>
      <Typography id="pageTitle" variant="h4" gutterBottom>
        System Health
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Development preview: All information displayed on this page
        is sample data.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              System Status
            </Typography>
            <Typography variant="h5" color="success.main">
              {healthData.status}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Queued Submissions
            </Typography>
            <Typography variant="h5">
              {healthData.queued}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Currently Processing
            </Typography>
            <Typography variant="h5">
              {healthData.processing}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Oldest Queued Submission
            </Typography>
            <Typography variant="h6">
              {healthData.oldestQueued}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Last Completed Submission
            </Typography>
            <Typography variant="h6">
              {healthData.lastCompleted}
            </Typography>
          </Paper>
        </Grid>

        {isSupportUser && (
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">
                Failed Submissions (Last 24 Hours)
              </Typography>
              <Typography variant="h5" color="error.main">
                {healthData.failedLast24Hours}
              </Typography>
            </Paper>
          </Grid>
        )}
      </Grid>

      {isSupportUser && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Support Team Details
          </Typography>

          <Alert severity="info">
            Detailed queue information and diagnostics will be
            added here.
          </Alert>
        </Box>
      )}
    </Box>
  );
}