const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;

app.get("/", (req, res) => {
  res.json({
    application: "Jio Relay",
    status: "running",
    runtime: "Node.js",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/ip", async (req, res) => {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data = await response.json();

    res.json({
      status: "success",
      outboundIp: data.ip,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

app.get("/connectivity", async (req, res) => {
  try {
    const response = await fetch("https://api.ipify.org?format=json");

    if (!response.ok) {
      throw new Error(`IP service returned ${response.status}`);
    }

    const data = await response.json();

    res.json({
      status: "UP",
      outboundIp: data.ip,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(502).json({
      status: "DOWN",
      message: error.message,
    });
  }
});
app.get("/api.php", (req, res) => {
  const action = req.query.action;

  if (action !== "proxy") {
    return res.status(400).json({
      status: "error",
      message: "Unsupported action",
    });
  }

  res.status(501).json({
    status: "not_configured",
    message:
      "Node.js relay endpoint reached successfully, but the authorized Jio integration is not configured.",
  });
});
