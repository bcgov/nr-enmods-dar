import { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import theme from "./theme";
import SystemHealthView from "./components/SystemHealthView";

function HealthPreview() {
  const [isSupportUser, setIsSupportUser] = useState(true);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          p: 2,
          bgcolor: "grey.100",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          flexWrap="wrap"
        >
          <Typography variant="subtitle1">
            Local Development Preview
          </Typography>

          <Button
            variant={isSupportUser ? "contained" : "outlined"}
            onClick={() => setIsSupportUser(true)}
          >
            Support Team
          </Button>

          <Button
            variant={!isSupportUser ? "contained" : "outlined"}
            onClick={() => setIsSupportUser(false)}
          >
            Public User
          </Button>
        </Stack>
      </Box>
      
      <SystemHealthView isSupportUser={isSupportUser} />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(<HealthPreview />);