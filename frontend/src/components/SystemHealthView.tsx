// For basic site components
import {
    Alert,
    Box,
    Chip,
    Grid,
    IconButton,
    Paper,
    Snackbar,
    Tooltip,
    Typography,
  } from "@mui/material";

// This is for the queue table
import { 
    DataGrid, 
    GridColDef, 
  } from "@mui/x-data-grid";

// For the copy icon and notification that file was copied
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useState } from "react";
  
  type SystemHealthViewProps = {
    isSupportUser: boolean;
  };
  
  export default function SystemHealthView({
    isSupportUser,
  }: SystemHealthViewProps) {
  
    // Set up clipboard notifciation state
    const [copyMessage, setCopyMessage] = useState("");

    // Placeholder data - will eventually come from the backend
    const healthData = {
      status: "Normal",
      queued: 8,
      processing: 1,
      oldestQueued: "10:42 AM",
      lastCompleted: "11:05 AM",
      failedLast24Hours: 2,
    };

    // Fictional queue records for development preview only
    const queueData = [
      {
        id: "1",
        submissionId: "a1b2c3d4-1111-4444-8888-123456789abc",
        originalFileName: "water_quality_december.csv",
        fileName: "a1b2c3d4-1111-4444-8888-123456789abc.csv",
        agency: "Example Laboratory A",
        submissionDate: "2026-12-31 09:15",
        status: "QUEUED",
        method: "API",
      },
      {
        id: "2",
        submissionId: "b2c3d4e5-2222-4444-8888-23456789abcd",
        originalFileName: "sample_results.csv",
        fileName: "b2c3d4e5-2222-4444-8888-23456789abcd.csv",
        agency: "Example Laboratory B",
        submissionDate: "2026-12-31 09:22",
        status: "DEL QUEUED",
        method: "Web",
      },
      {
        id: "3",
        submissionId: "c3d4e5f6-3333-4444-8888-3456789abcde",
        originalFileName: "field_samples.csv",
        fileName: "c3d4e5f6-3333-4444-8888-3456789abcde.csv",
        agency: "Example Agency C",
        submissionDate: "2026-12-31 09:30",
        status: "INPROGRESS",
        method: "API",
      },
      {
        id: "4",
        submissionId: "d4e5f6a7-4444-4444-8888-456789abcdef",
        originalFileName: "deletion_request.csv",
        fileName: "d4e5f6a7-4444-4444-8888-456789abcdef.csv",
        agency: "Example Laboratory D",
        submissionDate: "2026-12-31 09:45",
        status: "DELETING",
        method: "Web",
      },
    ];
  
    // Consistent way to display tooltips for a table
    const renderTooltipCell = (value: string) => (
      <Tooltip title={value || ""} arrow>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            height: "100%",
            width: "100%",
            overflow: "hidden",
            cursor: "help",
          }}
        >
          <Typography variant="body2" noWrap>
            {value}
          </Typography>
        </Box>
      </Tooltip>
    );

    // Define a table cell that can be copied (with a button)
    const renderCopyableCell = (value: string) => (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "100%",
          gap: 0.5,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0, height: "100%" }}>
          {renderTooltipCell(value)}
        </Box>
    
        <Tooltip title="Copy to clipboard">
          <IconButton
            size="small"
            aria-label="Copy value"
            onClick={async (event) => {
              event.stopPropagation();
    
              try {
                await navigator.clipboard.writeText(value);
                setCopyMessage("Copied to clipboard");
              } catch {
                setCopyMessage("Unable to copy");
              }
            }}
          >
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );

    // Define internal-only data table
    const queueColumns: GridColDef[] = [
      {
        field: "submissionId",
        headerName: "Submission ID",
        width: 290,
        renderCell: (params) =>
          renderCopyableCell(params.value ?? ""),
      },
      {
        field: "originalFileName",
        headerName: "Original Filename",
        width: 230,
        renderCell: (params) =>
          renderTooltipCell(params.value ?? ""),
      },
      {
        field: "fileName",
        headerName: "Internal Filename (GUID)",
        width: 330,
        renderCell: (params) =>
          renderCopyableCell(params.value ?? ""),
      },
      {
        field: "agency",
        headerName: "Agency",
        width: 200,
      },
      {
        field: "submissionDate",
        headerName: "Submission Time",
        width: 190,
      },
      {
        field: "status",
        headerName: "Status",
        width: 150,
        renderCell: (params) => {
          const status = String(params.value ?? "");
      
          const isQueued = [
            "QUEUED",
            "DEL QUEUED",
          ].includes(status);
      
          const isProcessing = [
            "INPROGRESS",
            "DELETING",
          ].includes(status);
      
          return (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                height: "100%",
              }}
            >
              <Chip
                label={status}
                size="small"
                color={
                  isQueued
                    ? "warning"
                    : isProcessing
                      ? "info"
                      : "default"
                }
                variant="outlined"
              />
            </Box>
          );
        },
      },
      {
        field: "method",
        headerName: "Method",
        width: 110,
      },
    ];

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
                Submission Time of Oldest Queued Item
              </Typography>
              <Typography variant="h6">
                {healthData.oldestQueued}
              </Typography>
            </Paper>
          </Grid>
  
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">
                Submission Time of Last Completed Item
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
              Current Queue Details
            </Typography>

            <Typography variant="body2" sx={{ mb: 2 }}>
              Submissions currently queued or being processed.
              Sample data only.
            </Typography>

            <Box sx={{ width: "100%", overflowX: "auto" }}>
              <DataGrid
                rows={queueData}
                columns={queueColumns}
                initialState={{
                  sorting: {
                    sortModel: [
                      { field: "submissionDate", sort: "asc" },
                    ],
                  },
                  pagination: {
                    paginationModel: {
                      pageSize: 10,
                      page: 0,
                    },
                  },
                }}
                pageSizeOptions={[10, 25, 50]}
                disableRowSelectionOnClick
                autoHeight
              />
            </Box>
          </Box>
        )}
        {/* Clipboard copy confirmation message */}
        <Snackbar
          open={Boolean(copyMessage)}
          autoHideDuration={2500}
          onClose={() => setCopyMessage("")}
          message={copyMessage}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
        />
        
      </Box>
    );
  }