function formatMessage(msg) {
  // baseline format (we’ll change this later to create a conflict)
  return `[app] ${msg}`;
}

module.exports = { formatMessage };
