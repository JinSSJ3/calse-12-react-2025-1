import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import ButtonGroup from "@mui/material/ButtonGroup";
import Button from "@mui/material/Button";
//import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import { useState } from "react";

const tema = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
    },
    background: {
      paper: "#1e1e1e",
      default: "#121212",
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sas serif",
    h2: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 500,
    },
  },
});

function App() {
  const [count, setCount] = useState(0);

  const handleDecrementar = () => {
    setCount((prevValor) => prevValor - 1);
  };
  const handleIncrementar = () => {
    setCount((prevValor) => prevValor + 1);
  };
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            padding: 4,
            borderRadius: 2,
            backgroundColor: "background.paper",
          }}
        >
          <Typography variant="h2" gutterBottom component={"h1"}>
            Contador clase 12
          </Typography>
          <Typography variant="h4" gutterBottom component={"p"}>
            Contador: {count}
          </Typography>
          <ButtonGroup variant="contained">
            <Button style={{ fontSize: "1.5rem" }} onClick={handleDecrementar}>
              -
            </Button>
            <Button color="secondary" onClick={() => setCount(0)}>
              Reset
            </Button>
            <Button style={{ fontSize: "1.5rem" }} onClick={handleIncrementar}>
              +
            </Button>
          </ButtonGroup>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
